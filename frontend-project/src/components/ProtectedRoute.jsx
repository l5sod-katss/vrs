import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  let user = localStorage.getItem("user");

  // If user exists, parse it
  if (user) {
    try {
      user = JSON.parse(user);
    } catch (err) {
      console.error("Failed to parse user from localStorage", err);
      user = null;
    }
  }

  const isLoggedIn = user && typeof user === "object";

  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;