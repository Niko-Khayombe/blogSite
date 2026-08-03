import { useEffect, useRef, useState } from "react";
import { HiChevronDown } from "react-icons/hi2";

export default function Dropdown({ label, value, options, onChange, className = "" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-700 hover:border-ink-300 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100"
      >
        <span className="truncate">
          {label ? <span className="text-ink-400">{label}: </span> : null}
          {current?.label}
        </span>
        <HiChevronDown className={`h-4 w-4 shrink-0 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-1.5 w-full min-w-max overflow-hidden rounded-lg border border-ink-200 bg-white py-1 shadow-soft-lg dark:border-ink-700 dark:bg-ink-800"
        >
          {options.map((opt) => (
            <li key={opt.value}>
              <button
                type="button"
                role="option"
                aria-selected={opt.value === value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`block w-full px-3.5 py-2 text-left text-sm hover:bg-ink-50 dark:hover:bg-ink-700 ${
                  opt.value === value ? "font-medium text-brand-600 dark:text-brand-400" : "text-ink-700 dark:text-ink-200"
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
