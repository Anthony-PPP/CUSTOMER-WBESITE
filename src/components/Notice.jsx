import { CheckCircle2, AlertCircle } from "lucide-react";
export default function Notice({ type = "success", title, children }) {
  const Icon = type === "success" ? CheckCircle2 : AlertCircle;
  const styles = type === "error"
    ? "border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950/50 dark:text-red-100"
    : "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-100";
  return (
    <div role={type === "error" ? "alert" : "status"} className={`flex gap-3 rounded-2xl border p-5 ${styles}`}>
      <Icon className="mt-0.5 shrink-0" aria-hidden />
      <div><p className="font-semibold">{title}</p><div className="mt-1 text-sm text-ink/85">{children}</div></div>
    </div>
  );
}
