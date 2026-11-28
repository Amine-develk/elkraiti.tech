import { Navigate, useLocation } from "react-router";

export function LegacyProjectRedirect({ to }: { to: string }) {
  const { search, hash } = useLocation();

  return <Navigate to={{ pathname: to, search, hash }} replace />;
}
