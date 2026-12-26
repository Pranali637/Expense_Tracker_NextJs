import { TransactionType,type Prisma} from "@/generated/prisma/client";

type Transaction = Prisma.TransactionGetPayload<object>;

interface TransactionListProps {
  transactions: Transaction[];
}

export default function TransactionList({
  transactions,
}: TransactionListProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-black">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-sm text-slate-500">
          <tr>
            <th className="px-5 py-4">Title</th>
            <th className="px-5 py-4">Category</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Type</th>
            <th className="px-5 py-4 text-right">Amount</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                No transactions found.
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <tr key={transaction.id} className="text-sm hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-800">
                  {transaction.title}
                </td>

                <td className="px-5 py-4 text-slate-500">
                  {transaction.category}
                </td>

                <td className="px-5 py-4 text-slate-500">
                  {new Date(transaction.date).toLocaleDateString("en-IN")}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      transaction.type === TransactionType.INCOME
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {transaction.type}
                  </span>
                </td>

                <td
                  className={`px-5 py-4 text-right font-semibold ${
                    transaction.type === TransactionType.INCOME
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {transaction.type === TransactionType.INCOME ? "+" : "-"}
                  ₹{Number(transaction.amount).toLocaleString("en-IN")}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}