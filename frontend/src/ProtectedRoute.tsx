import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";

const isAuthenticated = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  if (!user || !user.token) return false;
  return true;
};

export default function ProtectedRoute({ children }: PropsWithChildren) {
  return isAuthenticated() ? children : <Navigate to="/auth" replace />;
}
