import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const id = localStorage.getItem("id");

  if (!token || !id) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
