import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import Hero from "../components/Hero/Hero";
import BlogCard from "../components/BlogCard/BlogCard";
import CategoryCard from "../components/CategoryCard/CategoryCard";
import { BlogCardSkeleton } from "../components/Loader/Loader";
import { useBlogData } from "../context/BlogContext";

function SectionHeader({ eyebrow, title, to }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">{eyebrow}</p>}
        <h2 className="mt-1 font-display text-2xl font-semibold text-ink-900 dark:text-white sm:text-3xl">{title}</h2>
      </div>
      {to && (
        <Link to={to} className="hidden items-center gap-1 text-sm font-medium text-ink-500 hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400 sm:flex">
          View all <HiArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const { blogs, categories, loading, error } = useBlogData();

  const featured = blogs[0] || null;
  const latest = blogs.slice(0, 6);
  const trending = [...blogs].sort((a, b) => b.likes - a.likes).slice(0, 3);
  const contributors = Array.from(new Map(blogs.map((blog) => [blog.author?.id, blog.author]).filter(Boolean)).values()).slice(0, 6);
  const spotlight = blogs.find((blog) => blog.likes >= 5) || featured;

  return (
    <>
      <Hero featured={featured} contributors={contributors} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-3xl border border-brand-100 bg-gradient-to-r from-brand-600 to-brand-500 p-6 text-white shadow-soft-lg dark:border-brand-900/40">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100">Editorial spotlight</p>
              <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                {spotlight ? spotlight.title : "Fresh perspectives are arriving daily"}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-brand-50/90 sm:text-base">
                {spotlight ? spotlight.excerpt : "The latest posts from the community are now flowing into the site in real time."}
              </p>
            </div>
            <Link to="/blogs" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/25">
              See all stories <HiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <SectionHeader eyebrow="Fresh off the press" title="Latest articles" to="/blogs" />
        {error && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300">
            {error}
          </div>
        )}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)
            : latest.length > 0
              ? latest.map((blog) => <BlogCard key={blog.id} blog={blog} />)
              : <div className="col-span-full rounded-3xl border border-dashed border-ink-200 bg-ink-50/60 px-6 py-10 text-center text-sm text-ink-500 dark:border-ink-700 dark:bg-ink-900/40 dark:text-ink-400">
                  There are no published stories yet. Be the first to publish one.
                </div>}
        </div>
      </section>

      <section className="border-y border-ink-100 bg-ink-50/50 py-16 dark:border-ink-800 dark:bg-ink-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Right now" title="Trending this week" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {trending.length > 0
              ? trending.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} layout="row" />
                ))
              : <div className="col-span-full rounded-3xl border border-dashed border-ink-200 bg-white/70 px-6 py-10 text-center text-sm text-ink-500 dark:border-ink-700 dark:bg-ink-900/40 dark:text-ink-400">
                  Trending posts will appear here as people start engaging with the community.
                </div>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Browse" title="Explore by category" to="/categories" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.length > 0
            ? categories.map((c) => (
                <CategoryCard key={c.id} category={c} />
              ))
            : <div className="col-span-full rounded-3xl border border-dashed border-ink-200 bg-ink-50/60 px-6 py-10 text-center text-sm text-ink-500 dark:border-ink-700 dark:bg-ink-900/40 dark:text-ink-400">
                Categories will appear here once the site has content to organize.
              </div>}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-600 px-8 py-14 text-center shadow-soft-lg">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">Have something worth writing down?</h2>
          <p className="mx-auto mt-3 max-w-md text-brand-100">
            Publish your first post in minutes — no approval queue, no algorithm to please.
          </p>
          <Link
            to="/register"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-brand-700 transition hover:bg-brand-50"
          >
            Create your account
          </Link>
        </div>
      </section>
    </>
  );
}
