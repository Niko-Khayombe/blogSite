import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";

export default function SearchBar({ compact = false, className = "", defaultValue = "" }) {
  const [value, setValue] = useState(defaultValue);
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    navigate(`/blogs${value ? `?q=${encodeURIComponent(value)}` : ""}`);
  };

  return (
    <form onSubmit={onSubmit} className={`relative w-full ${compact ? "max-w-sm" : "max-w-xl"} ${className}`}>
      <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search articles, topics, authors…"
        aria-label="Search blogs"
        className={`w-full rounded-full border border-ink-200 bg-ink-50/60 py-2 pl-9 pr-4 text-sm text-ink-700 placeholder:text-ink-400 transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-100 dark:focus:bg-ink-900 ${
          compact ? "py-1.5" : "py-2.5"
        }`}
      />
    </form>
  );
}
