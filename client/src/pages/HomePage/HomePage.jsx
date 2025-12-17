import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  // Local state for username and password input fields.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // React Router hook allowing us to redirect the user programmatically.
  const navigate = useNavigate();

  /*
    handleRegister()
    ----------------
    • Sends a POST request to our backend's /register route.
    • The backend hashes the password and creates the user.
    • On success, we redirect the user to the login page.
    
    NOTE FOR STUDENTS:
    Registration does NOT log the user in. The user still needs to
    go to /login and submit their credentials to receive a JWT cookie.
  */
  const handleRegister = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:8080/api/auth/register", { username, password })
      .then((res) => {
        console.log(res.data); // For learning/debugging
        navigate("/login"); // Redirect user to login page
      })
      .catch((err) => console.error(err));
  };

  /*
    handleLogin()
    -------------
    This page doesn't log the user in directly.
    It simply navigates to the dedicated LoginPage component.
  */
  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div>
      <h1>Home Page</h1>
      <p>Our site is pretty cool. Register to check it out.</p>

      {/* 
        Registration form — just collects username and password and sends
        them to the backend. Nothing about authentication state happens here.
      */}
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

        <button onClick={handleRegister}>Register</button>
      </form>

      <h4>Already a member?</h4>
      {/* Link to the login page */}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
