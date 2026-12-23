/**
 * Shared loaders — public site + admin.
 * variant: "spinner" | "inline" | "page" | "panel" | "button"
 */
export function Spinner({ size = "md", className = "", light = false }) {
  const dims = {
    sm: "h-5 w-5 border-[2.5px]",
    md: "h-9 w-9 border-[3px]",
    lg: "h-12 w-12 border-[3.5px]",
  }[size];

  const ring = light
    ? "border-white/25 border-t-white"
    : "border-accent/20 border-t-accent";

  return (
    <span
      className={`inline-block animate-loader-spin rounded-full ${dims} ${ring} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

export function Loader({
  variant = "inline",
  label = "Loading…",
  className = "",
}) {
  if (variant === "button") {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <span
          className="inline-block h-4 w-4 shrink-0 animate-loader-spin rounded-full border-2 border-current/25 border-t-current"
          aria-hidden
        />
        <span>{label}</span>
      </span>
    );
  }

  if (variant === "page") {
    return (
      <div
        className={`grid min-h-[50vh] place-items-center px-4 py-16 ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="relative grid h-16 w-16 place-items-center">
            <span className="absolute inset-0 animate-loader-pulse rounded-full bg-accent/10" />
            <Spinner size="lg" />
          </div>
          <div>
            <p className="font-display text-base font-bold tracking-tight text-navy">
              {label}
            </p>
            <p className="mt-1 text-sm text-muted">Please wait a moment</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "panel") {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-white px-6 py-14 shadow-sm ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="relative grid h-14 w-14 place-items-center">
          <span className="absolute inset-0 animate-loader-pulse rounded-full bg-accent/10" />
          <Spinner size="md" />
        </div>
        <p className="text-sm font-semibold text-navy">{label}</p>
      </div>
    );
  }

  // inline (default) — tables, compact sections
  return (
    <div
      className={`flex items-center justify-center gap-3 py-8 ${className}`}
      role="status"
      aria-live="polite"
    >
      <Spinner size="sm" />
      <span className="text-sm font-semibold text-muted">{label}</span>
    </div>
  );
}

/** Full-viewport admin / auth gate */
export function PageLoader({ label = "Loading…" }) {
  return (
    <div
      className="grid min-h-screen place-items-center bg-[radial-gradient(600px_280px_at_50%_20%,rgba(30,136,229,0.12),transparent_60%),linear-gradient(180deg,#eaf2f8_0%,#f6f9fc_100%)] px-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border border-line bg-white px-8 py-10 shadow-soft">
        <div className="relative grid h-[4.5rem] w-[4.5rem] place-items-center">
          <span className="absolute inset-0 animate-loader-pulse rounded-full bg-accent/10" />
          <span className="absolute inset-2 animate-loader-spin rounded-full border-[3px] border-navy/10 border-t-navy" />
          <span className="h-3 w-3 rounded-full bg-accent shadow-[0_0_0_4px_rgba(30,136,229,0.15)]" />
        </div>
        <div className="text-center">
          <p className="font-display text-lg font-bold tracking-tight text-navy">
            Namami Medical Agency
          </p>
          <p className="mt-1.5 text-sm font-semibold text-muted">{label}</p>
        </div>
        <div className="h-1 w-36 overflow-hidden rounded-full bg-soft">
          <span className="block h-full w-1/2 animate-loader-bar rounded-full bg-gradient-to-r from-accent to-navy" />
        </div>
      </div>
    </div>
  );
}

export default Loader;
