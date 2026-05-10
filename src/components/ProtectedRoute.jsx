import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const authData = useAuth();

  if (!authData || !authData.user) {
    return <Navigate to="/login" />;
  }

  return children;
}