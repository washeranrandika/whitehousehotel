import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/layout/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-secondary">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        
        <header className="bg-secondary border-b border-tertiary px-8 py-4 flex items-center justify-between">
          <div className="text-sm text-tertiary">
            Logged in as{" "}
            <span className="font-semibold text-primary">
              {session.user?.name || session.user?.email}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-tertiary">
            <span className="w-2 h-2 rounded-full bg-tertiary inline-block" />
            System Online
          </div>
        </header>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
