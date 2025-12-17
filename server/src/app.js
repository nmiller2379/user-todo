import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import passport from "./passport.js";
import authRouter from "./features/auth/auth.routes.js";
import todoRouter from "./features/todos.js";
import { notFoundHandler, errorHandler } from "./middleware.js";

const app = express();

/*
  CORS configuration:
  - We allow our React frontend (localhost:5173) to communicate with this API.
  - `credentials: true` is required so the browser will send cookies
    (including our httpOnly JWT cookie) along with requests.
  - Without this, authentication would not work from the frontend.
*/
app.use(
  cors({
    origin: "http://localhost:5173", // React app origin during development
    credentials: true,
  })
);

// Core middleware
app.use(express.json()); // Parse incoming JSON
app.use(express.urlencoded({ extended: true })); // Support URL-encoded forms
app.use(cookieParser()); // Read cookies from requests
app.use(passport.initialize()); // Enable Passport for auth strategies

// Simple healthcheck route to verify API is running
app.get("/health", (req, res) => {
  res.send("API is running...");
});

/*
  Feature routes:
  - All authentication routes live under /api/auth
  - This keeps our app modular and organized (auth code stays in the auth folder)
*/
app.use("/api/auth", authRouter);
app.use("/api/todos", todoRouter);

// If we added more resources (books, users, etc.), their routers would go here.

// Error handlers (run after all routes)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
