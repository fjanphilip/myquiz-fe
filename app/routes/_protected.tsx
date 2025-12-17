import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "~/hooks/useAuth";
import MainLayout from "~/layouts/MainLayout";

export default function ProtectedLayout() {
  const { token, loading } = useAuth();

  if (loading) return null;
  if (!token) return <Navigate to="/login" replace />;

  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}
