import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  // Local state to store the form input values.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // React Router hook that lets us redirect the user after login.
  const navigate = useNavigate();

  /*
    handleLogin()
    -------------
    • Sends the username + password to the backend.
    • If the credentials are correct, the backend:
        - Authenticates the user using Passport's LocalStrategy
        - Generates a JWT
        - Stores that JWT in an httpOnly cookie (the frontend cannot read it)
    • Then we redirect the user to the protected Dashboard page.

    IMPORTANT:
    The option { withCredentials: true } tells axios to *include cookies*
    with the request AND accept cookies from the server's response.

    This is required for authentication to work with httpOnly cookies.
  */
  const handleLogin = (e) => {
    e.preventDefault();

    console.log("username:", username, "password:", password);

    axios
      .post(
        "http://localhost:8080/api/auth/login",
        { username, password },

        /*
          withCredentials:
          ----------------
          This is necessary because:
          • Our backend sets the JWT inside a cookie.
          • The cookie is httpOnly, so JavaScript cannot access it.
          • But axios still needs permission to send/receive cookies
            between the frontend (port 5173) and backend (port 8080).
        */
        { withCredentials: true }
      )
      .then((res) => {
        console.log(res.data);

        // Once login succeeds, send the user to the create-todo page.
        navigate("/create-todo");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1>Login Page</h1>
      <p>Log in to see our cool site.</p>

      {/* Standard login form */}
      <form>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Clicking Login triggers the login request */}
        <button onClick={handleLogin}>Login</button>
      </form>
    </div>
  );
}
