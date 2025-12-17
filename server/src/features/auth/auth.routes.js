import { Router } from "express";
import passport from "../../passport.js";
import User from "../../models/User.js";
import { generateToken } from "../../utils/jwt.js";
import { NODE_ENV } from "../../config.js";

const router = Router();

/*
  =====================================
  POST /api/auth/register
  =====================================
  Creates a new user.

  Expecting a request body like:
    { "username": "...", "password": "..." }

  Important:
  - The password is NOT stored as plain text.
    Our User model automatically hashes it before saving.
*/
router.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      message: "User created",
      user: { id: user._id, username: user.username },
    });
  } catch (err) {
    console.log(err);
    res.status(400).json({
      message: "User creation failed",
      error: err.message,
    });
  }
});

/*
  =====================================
  POST /api/auth/login
  =====================================
  Step 1: Passport Local Strategy verifies username + password.
          (We are NOT using sessions, so session: false.)

  Step 2: If login succeeds, we generate a JWT.

  Step 3: The JWT is sent back as an httpOnly cookie.
          - httpOnly means JavaScript cannot read it.
          - The browser will automatically send this cookie on future requests.
*/
router.post(
  "/login",
  passport.authenticate("local", { session: false }),
  (req, res) => {
    const token = generateToken(req.user);

    // Store JWT in an httpOnly cookie
    res.cookie("jwt", token, {
      httpOnly: true,
      // In production you would turn secure:true and sameSite:none on.
      secure: NODE_ENV === "production",
      sameSite: NODE_ENV === "production" ? "none" : "lax",
    });

    res.json({
      message: "Login successful",
      user: { id: req.user._id, username: req.user.username },
    });
  }
);

/*
  =====================================
  GET /api/auth/me   (Protected route)
  =====================================

  This route is JUST AN EXAMPLE of a protected route.

  What does "protected" mean?
  - Passport looks for the JWT in the httpOnly cookie.
  - If the JWT is valid → Passport sets req.user
  - If not → Passport returns a 401 automatically.

  This route simply returns the logged-in user's info.
  In a real application, any route that requires a logged-in user
  would use the same passport.authenticate("jwt") pattern.
*/
router.get(
  "/me",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    res.json({
      user: { id: req.user._id, username: req.user.username },
    });
  }
);

/*
  =====================================
  POST /api/auth/logout
  =====================================
  Clearing the cookie removes the JWT, which effectively "logs out" the user.
  After this, protected routes will return 401 until the user logs in again.
*/
router.post("/logout", (req, res) => {
  res.clearCookie("jwt");
  res.json({ message: "Logout successful" });
});

export default router;


/*

  =====================
  IN A REAL APPLICATION
  =====================
  In a real app, most "protected routes" would NOT live in this auth file.

  For example:
    - /api/books
    - /api/authors

  If those routes returned user-specific data, their code would stay in:
    - features/books.js
    - features/authors.js

  …but we would protect them by adding:
    passport.authenticate("jwt", { session: false })

  just like we did for /me.

  So: the auth directory handles logging in/out.
  The books/authors feature files handle *what* data we return.
  Authentication is just a layer in front of those routes.
*/
