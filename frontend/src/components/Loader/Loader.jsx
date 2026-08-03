export function Spinner({ className = "h-6 w-6" }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block animate-spin rounded-full border-2 border-ink-200 border-t-brand-600 dark:border-ink-700 dark:border-t-brand-400 ${className}`}
    />
  );
}

export function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner className="h-8 w-8" />
    </div>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-900">
      <div className="aspect-[16/10] bg-ink-100 dark:bg-ink-800" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-20 rounded bg-ink-100 dark:bg-ink-800" />
        <div className="h-4 w-full rounded bg-ink-100 dark:bg-ink-800" />
        <div className="h-4 w-2/3 rounded bg-ink-100 dark:bg-ink-800" />
        <div className="flex items-center gap-2 pt-2">
          <div className="h-8 w-8 rounded-full bg-ink-100 dark:bg-ink-800" />
          <div className="h-3 w-24 rounded bg-ink-100 dark:bg-ink-800" />
        </div>
      </div>
    </div>
  );
}

export function TextSkeleton({ lines = 3 }) {
  return (
    <div className="animate-pulse space-y-2.5">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 rounded bg-ink-100 dark:bg-ink-800"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}
