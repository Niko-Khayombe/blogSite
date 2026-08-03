import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { HiOutlineMagnifyingGlass, HiOutlineDocumentMagnifyingGlass } from "react-icons/hi2";
import BlogCard from "../components/BlogCard/BlogCard";
import { BlogCardSkeleton } from "../components/Loader/Loader";
import EmptyState from "../components/EmptyState/EmptyState";
import Pagination from "../components/Pagination/Pagination";
import Dropdown from "../components/ui/Dropdown";
import { CategoriesSidebar, TagsCloud } from "../components/Sidebar/Sidebar";
import { useBlogData } from "../context/BlogContext";
import { categories } from "../data/categories";

const PAGE_SIZE = 6;

const sortOptions = [
  { value: "recent", label: "Most recent" },
  { value: "popular", label: "Most liked" },
  { value: "discussed", label: "Most discussed" },
  { value: "reading", label: "Quickest read" },
];

export default function Blogs() {
  const { blogs } = useBlogData();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "all");
  const [sort, setSort] = useState(params.get("sort") || "recent");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [query, category, sort, page]);

  useEffect(() => setPage(1), [query, category, sort]);

  const allTags = useMemo(() => [...new Set(blogs.flatMap((b) => b.tags))].slice(0, 12), [blogs]);

  const filtered = useMemo(() => {
    let list = blogs.filter((b) => {
      const matchesQuery =
        !query ||
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesCategory = category === "all" || b.categoryId === category;
      return matchesQuery && matchesCategory;
    });

    switch (sort) {
      case "popular":
        list = [...list].sort((a, b) => b.likes - a.likes);
        break;
      case "discussed":
        list = [...list].sort((a, b) => b.commentsCount - a.commentsCount);
        break;
      case "reading":
        list = [...list].sort((a, b) => a.readingTime - b.readingTime);
        break;
      default:
        list = [...list].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    }
    return list;
  }, [blogs, query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const categoryOptions = [{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c.id, label: c.name }))];

  const onSubmitSearch = (e) => {
    e.preventDefault();
    setParams({ q: query });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink-900 dark:text-white">All articles</h1>
        <p className="mt-1 text-ink-500 dark:text-ink-400">{filtered.length} articles and counting.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <form onSubmit={onSubmitSearch} className="relative flex-1">
              <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title or tag…"
                className="w-full rounded-lg border border-ink-200 bg-white py-2.5 pl-9 pr-4 text-sm dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100"
              />
            </form>
            <Dropdown options={categoryOptions} value={category} onChange={setCategory} className="sm:w-52" />
            <Dropdown options={sortOptions} value={sort} onChange={setSort} label="Sort" className="sm:w-52" />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => <BlogCardSkeleton key={i} />)}
            </div>
          ) : paginated.length === 0 ? (
            <EmptyState
              icon={HiOutlineDocumentMagnifyingGlass}
              title="No articles match your filters"
              description="Try a different search term or clear the category filter."
              action={
                <button
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                  className="text-sm font-medium text-brand-600 dark:text-brand-400"
                >
                  Clear filters
                </button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {paginated.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}

          <div className="mt-10">
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        </div>

        <aside className="space-y-6">
          <CategoriesSidebar active={categories.find((c) => c.id === category)?.slug} />
          <TagsCloud tags={allTags} onSelect={(t) => setQuery(t)} />
        </aside>
      </div>
    </div>
  );
}
