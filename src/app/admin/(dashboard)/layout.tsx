import AuthGuard from "@/components/auth/AuthGuard";
import AdminShell from "@/components/layout/AdminShell";

export const metadata = {
  title: "Admin Dashboard | Craftly Studio",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-dvh bg-bg-primary overflow-hidden">
      <AuthGuard>
        <AdminShell>{children}</AdminShell>
      </AuthGuard>
    </div>
  );
}
