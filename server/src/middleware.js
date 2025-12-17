// This file is unchanged from the middleware patterns you've already used.
// These helpers make our API easier to maintain and debug.

/*
  asyncHandler:
  -------------
  Express does NOT automatically catch errors inside async functions.
  This helper wraps an async route so that:
    - if the async function succeeds → it behaves normally
    - if it throws an error → the error is passed to Express's error handler

  We will use this in our routes to avoid writing try/catch everywhere.
*/
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

/*
  notFoundHandler:
  ----------------
  Runs ONLY if no route matched the request.
  This lets us return a clean, consistent 404 JSON response.
*/
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({ message: "Resource not found" });
};

/*
  errorHandler:
  -------------
  This is our global error handler.
  Any error passed to `next(err)` or thrown inside asyncHandler
  will eventually come here.

  - Logs the error for debugging
  - Sends a JSON response instead of crashing the server
*/
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // If a route already set a status (e.g., 400), keep it.
  // Otherwise default to 500 (server error).
  const status = res.statusCode !== 200 ? res.statusCode : 500;

  res.status(status).json({ success: false, message: err.message });
};
