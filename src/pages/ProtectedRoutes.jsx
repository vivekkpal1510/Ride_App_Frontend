import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {

  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    axios.get(import.meta.env.VITE_VALIDATE_URL, {
      withCredentials: true
    })
    .then(() => {
      setAuthenticated(true);
      setLoading(false);
    })
    .catch(() => {
      setAuthenticated(false);
      setLoading(false);
    });

  }, []);
  if (loading) return <div>Loading...</div>;
  if (!authenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
};
export default ProtectedRoute;