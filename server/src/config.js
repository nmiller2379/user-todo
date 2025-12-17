/*
========
DRY CODE
========
This is a fundamental programming concept -- Don't Repeat Yourself. We use our JWT_SECRET variable in two different places

We also use the MONGO_URI in our code as well as the NODE_ENV in our code. For each one of those, I would have to write "import dotenv from 'dotenv'" and "dotenv.config()". That's definitely repeating myself. With my config module, I can configure those environment variables one time, the export them and use them where they're needed.
*/


import dotenv from "dotenv";
dotenv.config();

// Throwing errors in case env is missing.
if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is required but missing in .env");
}

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is required but missing in .env");
}

// Exporting each variable for use elsewhere in the codebase.
export const JWT_SECRET = process.env.JWT_SECRET;
export const MONGO_URI = process.env.MONGO_URI;
export const NODE_ENV = process.env.NODE_ENV || "production";
