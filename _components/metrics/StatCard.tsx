import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function StatCard({
  title,
  value,
  subtitle,
  children,
}: StatCardProps) {
  return (
    <div className="min-w-full flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
          {title}
        </p>
        <p className="mt-2 text-2xl font-bold text-white">{value}</p>
        {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
      </div>

      {children && <div className="mt-4 flex items-center">{children}</div>}
    </div>
  );
}
