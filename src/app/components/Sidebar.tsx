
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "📊",
  },
  {
    name: "Transactions",
    href: "/transactions",
    icon: "💳",
  },
  {
    name: "Add Transaction",
    href: "/transactions/new",
    icon: "➕",
  },
  {
    name: "Settings",
    href: "/settings",
    icon: "⚙️",
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await signOut({
      redirectTo: "/login",
    });
  }

  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-900 p-5 text-white">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          Expense<span className="text-blue-400">Tracker</span>
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your money wisely
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="rounded-lg px-4 py-3 text-left text-red-400 transition hover:bg-slate-800"
      >
        🚪 Logout
      </button>

    </aside>
  );
}
