import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";
/*
  JWT_SECRET:
  -----------
  This is the secret key used to "sign" our JSON Web Tokens.

  What does signing mean?
    - When we create a JWT, the server uses this secret to generate
      a cryptographic signature.
    - When the server later receives a token, it uses the SAME secret
      to verify that the token is valid and was created by us.

  Why is this important?
    - If the secret is guessed or leaked, anyone could create a fake token
      that looks valid to the server.
    - Therefore the secret should be long, random, and stored in an
      environment variable (never hard-coded in real applications).

  In short:
    The JWT secret protects your users by ensuring that only YOUR server
    can generate valid authentication tokens.
*/


/*
  generateToken(user)
  --------------------

  This function creates a signed JWT (JSON Web Token) for a user.
  We call it right after the user successfully logs in.

  A JWT has three parts:
    1. Header       (algorithm + token type)
    2. Payload      (the data we care about)
    3. Signature    (verifies that the token was created by our server)

  What we put in the payload:
    - id: the user's MongoDB _id
    - username: optional, useful for convenience

  Important:
    - NEVER store passwords or sensitive data in a JWT payload.
    - The payload is not encrypted, just encoded.

  Why we sign the token:
    - The server signs the token using JWT_SECRET.
    - When the user makes future requests, the server can verify the signature.
    - If the signature is valid -> we know the token was created by us.

  expiresIn:
    - Limits how long the token is valid.
    - "1h" = the user will need to log in again in 1 hour
*/
export function generateToken(user) {
  return jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    JWT_SECRET,
    {
      expiresIn: "1h",
    }
  );
}
