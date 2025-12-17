import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { Schema, model } = mongoose;

const UserSchema = new Schema({
  // Each user has a unique username
  username: { type: String, required: true, unique: true },
  // We will store a *hashed* password here (never the plain text)
  password: { type: String, required: true },
});

/*
  Hash the password before saving the user document.

  - `pre("save")` is Mongoose "middleware":
      it runs *before* the document is saved to the database.
  - We use it to replace the plain-text password with a secure hash,
    so plain passwords are never stored in MongoDB.
*/
UserSchema.pre("save", async function () {
  // If the password hasn't changed, don't re-hash it
  if (!this.isModified("password")) return;

  // Hash the password with 10 salt rounds (a common default)
  const hash = await bcrypt.hash(this.password, 10);

  // Replace the plain password with the hashed version
  this.password = hash;
});

const User = model("User", UserSchema);

export default User;


