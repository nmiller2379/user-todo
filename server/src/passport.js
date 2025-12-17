import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import { JWT_SECRET } from "./config.js";



/*
  ================================
  Local Strategy (Login Strategy)
  ================================

  This strategy runs ONLY when a user logs in with username + password.

  What it does:
  - Looks up the user by username
  - Compares the plain password with the hashed password in the database
  - If the credentials are valid → `done(null, user)`
  - If invalid → `done(null, false)`

  Important:
  - Local Strategy does NOT create a session.
  - We use it only to verify login credentials.
  - After verification, our route will generate a JWT for the user.
*/
passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      // Find the user by username
      const user = await User.findOne({ username });
      if (!user) {
        return done(null, false, { message: "Incorrect username" });
      }

      // Compare supplied password with hashed password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return done(null, false, { message: "Incorrect password" });
      }

      // Login success → send user object to the route handler
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

/*
  ======================================
  JWT Strategy (Authorization Strategy)
  ======================================

  This strategy runs on EVERY protected route (ex: /me, /dashboard).

  What it does:
  - Reads the JWT from an httpOnly cookie called "jwt"
  - Verifies the token using our secret key
  - Extracts the payload (user.id, username, etc.)
  - Looks up the user in the database
  - If valid → attaches the user object to req.user
  - If not valid → request is rejected (401)

  Important:
  - This strategy does NOT log the user in.
  - It ONLY checks whether the user is already authenticated via JWT.
*/
const jwtOptions = {
  // Extract JWT specifically from a cookie named "jwt"
  jwtFromRequest: ExtractJwt.fromExtractors([(req) => req?.cookies?.jwt]),
  secretOrKey: JWT_SECRET,
};

passport.use(
  new JwtStrategy(jwtOptions, async (payload, done) => {
    try {
      // payload.id comes from the token we created during login
      const user = await User.findById(payload.id);

      // If user exists → auth successful
      if (user) return done(null, user);

      // If token is valid but user no longer exists
      return done(null, false);
    } catch (err) {
      return done(err, false);
    }
  })
);

export default passport;

/*
  About "sessions" (important concept):

  In traditional web applications (like old-school Express apps),
  when a user logs in, the server creates a *session* — an entry in
  server memory or a database that stores information about that user.

  The server then sends a small cookie back to the browser
  (usually called "connect.sid") that contains just a session ID.

  On each request:
    - the browser sends the session ID cookie,
    - the server looks up the session by that ID,
    - and the server remembers who the user is.

  This is called "session-based authentication."

  In *our* app, we are NOT using Passport sessions.
  Instead, we are using a JWT (JSON Web Token) stored in an httpOnly cookie.

  We do this because:
    - JWT-based auth is stateless (no session store needed)
    - It's very common in modern APIs and MERN applications
    - Cookies still make the browser send the token automatically
    - Passport is only used to VERIFY the JWT, not to create a session

  So when we say “Passport does not create a session,” we mean:
    - it does NOT store user data on the server,
    - it does NOT create a session ID,
    - it does NOT use the built-in serialize/deserialize functions.

  Instead:
    - The LocalStrategy verifies the login credentials
    - Our login route creates a JWT
    - The JWT Strategy verifies that JWT on future requests
    - If valid, Passport attaches the user to req.user
*/
