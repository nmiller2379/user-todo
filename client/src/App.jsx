import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import LoginPage from "./pages/LoginPage/LoginPage";
import CreateTodo from "./pages/CreateTodo/CreateTodo";
import TodosDisplay from "./pages/TodosDisplay/TodosDisplay";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <div className="App">
      {/* 
        The Router wraps our entire app so we can navigate between pages
        using <Route> elements. 
      */}
      <Router>
        <Routes>
          {/* Public route: anyone can visit the home page */}
          <Route path="/" element={<HomePage />} />

          {/* Public route: the login form lives here */}
          <Route path="/login" element={<LoginPage />} />

          {/*
            Protected route:
            ----------------
            • We are not rendering <DashboardPage> directly.
            • Instead, we pass it into our <ProtectedRoute> component.
            • ProtectedRoute will check whether the user is logged in
              (by asking the backend).
            • If the user is *not* logged in, it redirects them to /login.
            • If the user *is* logged in, it renders the DashboardPage.

            IMPORTANT:
            This protects the *user interface* only. The backend still
            enforces real security — even if someone bypasses this
            component, the server's /me route requires a valid JWT cookie.
          */}
          <Route
            path="/create-todo"
            element={<ProtectedRoute element={CreateTodo} />}
          />
          <Route
            path="/create-todo"
            element={<ProtectedRoute element={CreateTodo} />}
          />
          <Route
            path="/todos"
            element={<ProtectedRoute element={TodosDisplay} />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
