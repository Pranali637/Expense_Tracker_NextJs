
import Link from "next/link";

// interface DashboardHeaderProps {
//   name: string;
// }

export default function DashboardHeader(props:{
name:string
}
) {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

      {/* Welcome Message */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome back, {props.name}!
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Heres your financial overview for today.
        </p>

        <p className="mt-2 text-xs text-slate-400">
          {currentDate}
        </p>
      </div>

      {/* Add Transaction Button */}
      <Link
        href="/transactions/new"
        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        + Add Transaction
      </Link>

    </header>
  );
}
