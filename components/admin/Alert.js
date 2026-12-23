export default function Alert({ tone = "error", children }) {
  const styles =
    tone === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : tone === "info"
        ? "border-sky-200 bg-sky-50 text-navy"
        : "border-rose-200 bg-rose-50 text-rose-900";

  const dot =
    tone === "success"
      ? "bg-emerald-500"
      : tone === "info"
        ? "bg-sky-500"
        : "bg-rose-500";

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm font-medium leading-relaxed shadow-sm ${styles}`}
      role="alert"
    >
      <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${dot}`} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
