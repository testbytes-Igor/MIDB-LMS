import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface Props {
  children: React.ReactNode;
  perfilPermitido?: string[];
}

export default function ProtectedRoute({
  children,
  perfilPermitido,
}: Props) {
  const {
    user,
    perfil,
    loading,
  } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Carregando...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (
    perfilPermitido &&
    !perfilPermitido.includes(
      perfil || ""
    )
  ) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
}