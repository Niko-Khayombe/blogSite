import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <nav className="flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-500 disabled:opacity-40 hover:enabled:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:enabled:bg-ink-800"
        aria-label="Previous page"
      >
        <HiChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((p, i) => (
        <div key={p} className="flex items-center">
          {i > 0 && pages[i - 1] !== p - 1 && <span className="px-1 text-ink-300">…</span>}
          <button
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition ${
              p === page
                ? "bg-brand-600 text-white"
                : "text-ink-600 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-ink-800"
            }`}
          >
            {p}
          </button>
        </div>
      ))}

      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-500 disabled:opacity-40 hover:enabled:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:enabled:bg-ink-800"
        aria-label="Next page"
      >
        <HiChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
