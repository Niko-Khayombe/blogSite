import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { categories } from "../data/categories";
import { useBlogData } from "../context/BlogContext";
import CategoryCard from "../components/CategoryCard/CategoryCard";
import BlogCard from "../components/BlogCard/BlogCard";
import EmptyState from "../components/EmptyState/EmptyState";
import { HiOutlineDocumentMagnifyingGlass } from "react-icons/hi2";

export default function Categories() {
  const [params, setParams] = useSearchParams();
  const { blogs } = useBlogData();
  const activeSlug = params.get("c");
  const active = categories.find((c) => c.slug === activeSlug);

  const filtered = useMemo(
    () => (active ? blogs.filter((b) => b.categoryId === active.id) : []),
    [active, blogs]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ink-900 dark:text-white">Categories</h1>
      <p className="mt-1 text-ink-500 dark:text-ink-400">Browse articles by the topics you care about.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <button key={c.id} onClick={() => setParams({ c: c.slug })} className="text-left">
            <div className={active?.id === c.id ? "ring-2 ring-brand-500 rounded-2xl" : ""}>
              <CategoryCard category={c} />
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">{active.name} articles</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-3">
                <EmptyState
                  icon={HiOutlineDocumentMagnifyingGlass}
                  title="No articles here yet"
                  description="Check back soon, or explore another category."
                />
              </div>
            ) : (
              filtered.map((b) => <BlogCard key={b.id} blog={b} />)
            )}
          </div>
        </div>
      )}
    </div>
  );
}
