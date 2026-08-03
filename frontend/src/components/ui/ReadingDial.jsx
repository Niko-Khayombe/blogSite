// The signature element: a small ring that fills proportionally to reading
// time (capped visually at 15 min) instead of a plain "X min read" string.
export default function ReadingDial({ minutes, size = 30 }) {
  const pct = Math.min(minutes / 15, 1);
  const r = 11;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct);

  return (
    <div className="flex items-center gap-1.5" title={`${minutes} min read`}>
      <svg width={size} height={size} viewBox="0 0 26 26" className="shrink-0 -rotate-90">
        <circle cx="13" cy="13" r={r} fill="none" strokeWidth="2" className="stroke-ink-200 dark:stroke-ink-700" />
        <circle
          cx="13"
          cy="13"
          r={r}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          className="stroke-brand-600 dark:stroke-brand-400 transition-all duration-500"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="text-xs font-medium text-ink-500 dark:text-ink-400">{minutes} min</span>
    </div>
  );
}
