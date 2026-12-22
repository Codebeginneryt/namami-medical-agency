import { AuthProvider } from "@/lib/auth-context";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: {
    default: "Admin",
    template: "%s | Admin · Namami Medical Agency",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return (
    <AuthProvider>
      <AdminShell>{children}</AdminShell>
    </AuthProvider>
  );
}
