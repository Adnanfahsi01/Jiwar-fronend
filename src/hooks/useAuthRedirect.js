import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../features/auth/store/authStore";

export const useAuthRedirect = (protectedRoute = true) => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    if (protectedRoute && !isAuthenticated) navigate("/login", { replace: true });
    if (!protectedRoute && isAuthenticated) navigate("/app/home", { replace: true });
  }, [isAuthenticated, navigate, protectedRoute]);
};
