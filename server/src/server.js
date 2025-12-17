// This file works exactly the same as in our previous API activities.
// We do NOT handle authentication here. Authentication is part of the app logic
// (inside app.js and our feature routes), so the server file stays simple.

// Load environment variables (MONGO_URI, PORT, JWT_SECRET, etc.)
import { MONGO_URI } from "./config.js";

import app from "./app.js";
import connectDB from "./db.js";

// Connect to MongoDB before starting the server
connectDB(MONGO_URI);

const PORT = process.env.PORT || 5000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// We export app for testing or future tooling, but it isn't required for auth
export default app;
