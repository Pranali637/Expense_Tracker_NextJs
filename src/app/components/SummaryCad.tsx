
interface SummaryCardProps {
  title: string;
  amount: number;
  icon: string;
  color: string;
}

export default function SummaryCard({
  title,
  amount,
  icon,
  color,
}: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <span className={`rounded-lg p-3 ${color}`}>
          {icon}
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-slate-900">
        ₹
        {amount.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </h2>

    </div>
  );
}
