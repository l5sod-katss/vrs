import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user");

  const isLoggedIn =
    user &&
    user !== "null" &&
    user !== "undefined";

  return isLoggedIn ? children : <Navigate to="/" replace />;
}

export default ProtectedRoute;