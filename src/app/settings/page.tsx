
import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import LogoutButton from "../components/logoutButton";

export default async function SettingsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-10">
        <h1 className="text-3xl font-bold text-green-100">
          Settings
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your account settings.
        </p>

        <div className="mt-8 max-w-2xl rounded-xl border bg-black p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Profile Information
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-slate-500">
                Name
              </label>
              <p className="mt-1 font-medium">
                {session.user.name || "Not available"}
              </p>
            </div>

            <div>
              <label className="text-sm text-slate-500">
                Email
              </label>
              <p className="mt-1 font-medium">
                {session.user.email || "Not available"}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-6">
            <LogoutButton/>
          </div>
      </main>
    </div>
  );
}
