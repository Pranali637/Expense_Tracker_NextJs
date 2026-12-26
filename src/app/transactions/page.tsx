import { auth } from "../../../auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import TransactionList from "@/app/components/TransactionList";
import Link from "next/link";

export default async function TransactionsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      date: "desc",
    },
  });

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Transactions
            </h1>
            <p className="mt-2 text-slate-500">
              Manage all your income and expenses.
            </p>
          </div>

          <Link
            href="/transactions/new"
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            + Add Transaction
          </Link>
        </div>

        <div className="mb-6 rounded-xl border bg-gray p-5">
          <p className="text-sm text-slate-500">
            Total Transactions
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            {transactions.length}
          </h2>
        </div>

        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
}
