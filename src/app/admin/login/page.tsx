import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import Logo from "@/components/Logo";
import { getSession } from "@/lib/auth";

export default async function AdminLoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-brand"><Logo size={52} /><span>NKM Associates</span></div>
        <h1>Admin sign in</h1>
        <p className="muted">Sign in to view new company leads from Companies House.</p>
        <LoginForm />
      </div>
    </div>
  );
}
