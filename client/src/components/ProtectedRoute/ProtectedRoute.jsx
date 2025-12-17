import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

/*
  isAuthenticated()
  -----------------
  This helper function asks the backend:
      "Is the current user logged in?"

  How does it know?
  • The request includes { withCredentials: true },
    which tells the browser to send the httpOnly JWT cookie.
  • The server verifies the JWT using Passport’s JWT strategy.
  • If the token is valid, the server returns 200 OK.
  • If not, the server returns 401 Unauthorized.

  NOTE FOR STUDENTS:
  This is the ONLY reliable way to check authentication.
  The frontend cannot see or read the cookie, so it must ask the backend.
*/
const isAuthenticated = async () => {
  try {
    const response = await axios.get("http://localhost:8080/api/auth/me", {
      withCredentials: true,
    });
    return response.status === 200; // Backend confirms authentication
  } catch (error) {
    console.error(error);
    return false; // Not authenticated
  }
};

const ProtectedRoute = ({ element: Component }) => {
  /*
    isAuth can be:
      null → still checking
      true → user is authenticated
      false → user is not authenticated
  */
  const [isAuth, setIsAuth] = useState(null);

  /*
    When the route first loads, we immediately check with the backend
    to see whether the user is logged in.

    NOTE:
    This is *frontend* protection. It prevents a logged-out user from
    seeing the UI for this route. But real security is enforced on the
    backend — even if a user bypassed this component, the server would
    still reject requests without a valid JWT cookie.
  */
  useEffect(() => {
    const checkAuth = async () => {
      const auth = await isAuthenticated();
      setIsAuth(auth);
    };
    checkAuth();
  }, []);

  /*
    While authentication is being checked, we show a loading indicator.

    This prevents the page from flashing the protected content before
    the auth state is known.
  */
  if (isAuth === null) {
    return <div>Loading...</div>;
  }

  /*
    If authenticated:
      → Render the protected component (e.g., DashboardPage)

    If NOT authenticated:
      → Redirect the user to the login page

    Navigate works like a redirect in React Router.
  */
  return isAuth ? <Component /> : <Navigate to="/login" />;
};

export default ProtectedRoute;

