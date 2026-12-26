
import TransactionForm from "../../components/transactionForm";
import Sidebar from "@/app/components/Sidebar";
import { auth } from "../../../../auth";
import { redirect } from "next/navigation";

export default async function NewTransactionPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-10">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Add New Transaction
            </h1>

            <p className="mt-2 text-slate-500">
              Record your income and expenses to keep track of your finances.
            </p>
          </div>

          <TransactionForm />
        </div>
      </main>
    </div>
  );
}
