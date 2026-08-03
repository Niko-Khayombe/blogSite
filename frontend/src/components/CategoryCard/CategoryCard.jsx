import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";

const dot = {
  brand: "bg-brand-500",
  indigo: "bg-indigo-signal",
  emerald: "bg-emerald-signal",
};

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/categories?c=${category.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-ink-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft-lg dark:border-ink-800 dark:bg-ink-900"
    >
      <div>
        <span className={`inline-block h-2.5 w-2.5 rounded-full ${dot[category.color]}`} />
        <h3 className="mt-3 font-display text-lg font-semibold text-ink-900 dark:text-white">{category.name}</h3>
        <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">{category.description}</p>
      </div>
      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-ink-400">{category.count} articles</span>
        <HiArrowRight className="h-4 w-4 text-ink-400 transition group-hover:translate-x-1 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
      </div>
    </Link>
  );
}
