const colorMap = {
  brand: "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300",
  indigo: "bg-indigo-50 text-indigo-signal dark:bg-indigo-900/30 dark:text-indigo-300",
  emerald: "bg-emerald-50 text-emerald-signal dark:bg-emerald-900/30 dark:text-emerald-300",
  gray: "bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300",
};

export function Badge({ color = "brand", children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${colorMap[color]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Tag({ children, className = "", onClick }) {
  const Comp = onClick ? "button" : "span";
  return (
    <Comp
      onClick={onClick}
      className={`inline-flex items-center rounded-full border border-ink-200 px-2.5 py-1 text-xs text-ink-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-brand-500 dark:hover:text-brand-400 ${className}`}
    >
      #{children}
    </Comp>
  );
}
