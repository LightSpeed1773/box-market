import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("access");

  if (!token) {
    // Not logged in → redirect to login
    return <Navigate to="/admin/login" replace />;
  }

  // Optionally, decode token to check expiration
  return <Outlet />; // render the nested routes
};

export default ProtectedRoute;