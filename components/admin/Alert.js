export default function Alert({ tone = "error", children }) {
  const styles =
    tone === "success"
      ? "border-mint/30 bg-[#e8f6f2] text-[#145a50]"
      : tone === "info"
        ? "border-accent/30 bg-accent-soft text-navy"
        : "border-red-200 bg-red-50 text-red-800";

  return (
    <div className={`rounded-[10px] border px-3.5 py-2.5 text-sm font-medium ${styles}`}>
      {children}
    </div>
  );
}
