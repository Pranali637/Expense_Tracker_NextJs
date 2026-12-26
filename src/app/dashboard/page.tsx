
import { auth } from "../../../auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";

import Sidebar from "@/app/components/Sidebar";
import DashboardHeader from "@/app/components/DashboardHeader";
import SummaryCard from "../components/SummaryCad";
import TransactionList from "@/app/components/TransactionList";
import { TransactionType } from "@/generated/prisma/enums";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  // Fetch transactions of the logged-in user
  const transactions = await prisma.transaction.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      date: "desc",
    },
  });

  // Calculate total income
  const totalIncome = transactions
    .filter((transaction) => transaction.type === TransactionType.INCOME)
    .reduce(
      (total, transaction) => total + Number(transaction.amount),
      0
    );

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((transaction) => transaction.type === TransactionType.EXPENSE)
    .reduce(
      (total, transaction) => total + Number(transaction.amount),
      0
    );

  // Available balance = Income - Expenses
  const balance = totalIncome - totalExpenses;

  // Get user's name
  const name = session.user.name || "User";

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-6 lg:p-10">
        {/* Header */}
        <DashboardHeader name={name} />

        {/* Summary Cards */}
        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            icon="💰"
            color="bg-green-100"
          />

          <SummaryCard
            title="Total Expenses"
            amount={totalExpenses}
            icon="💸"
            color="bg-red-100"
          />

          <SummaryCard
            title="Available Balance"
            amount={balance}
            icon="🏦"
            color="bg-blue-100"
          />
        </section>

        {/* Recent Transactions */}
        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">
              Recent Transactions
            </h2>

            <a
              href="/transactions"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              View All
            </a>
          </div>

          <TransactionList transactions={transactions} />
        </section>
      </main>
    </div>
  );
}
