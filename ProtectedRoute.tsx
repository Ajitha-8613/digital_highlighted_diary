import { ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "@/lib/store";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!store.isSessionValid()) {
      navigate("/");
    } else {
      store.refreshSession();
    }
  }, [navigate]);

  if (!store.isSessionValid()) return null;
  return <>{children}</>;
};

export default ProtectedRoute;
