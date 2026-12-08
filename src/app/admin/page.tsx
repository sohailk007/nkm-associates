import { redirect } from "next/navigation";
import LeadsDashboard from "@/components/admin/LeadsDashboard";
import Logo from "@/components/Logo";
import LogoutButton from "@/components/admin/LogoutButton";
import { getSession } from "@/lib/auth";
import { companiesHouseConfigured } from "@/lib/companiesHouse";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <>
      <header className="admin-bar">
        <div className="admin-bar-brand"><Logo size={38} /><span>NKM Associates</span><em>Leads</em></div>
        <div className="admin-bar-user"><span>{session.email}</span><LogoutButton /></div>
      </header>
      <main className="admin-main">
        <LeadsDashboard apiKeyMissing={!companiesHouseConfigured()} />
      </main>
    </>
  );
}
