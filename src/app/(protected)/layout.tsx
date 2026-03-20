import { redirect } from "next/navigation";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Replace with real auth check
  const isAuthenticated = true;

  if (!isAuthenticated) {
    redirect("/");
  }

  return <>{children}</>;
}
