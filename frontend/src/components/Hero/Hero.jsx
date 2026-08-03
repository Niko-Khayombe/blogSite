import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import UserAvatar from "../ui/UserAvatar";

export default function Hero({ featured, contributors = [] }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 dark:border-ink-800">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl dark:bg-brand-900/20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300">
              Issue No. 47 · This week's dispatch
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-900 dark:text-white sm:text-5xl lg:text-6xl">
              Writing that's still being <span className="text-brand-600 dark:text-brand-400">thought through.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-ink-500 dark:text-ink-400">
              Konekt is where engineers, designers, and builders publish the notes they'd normally
              keep in a private doc — half-finished opinions included.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-brand-700"
              >
                Start reading
                <HiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg border border-ink-200 px-5 py-3 text-sm font-medium text-ink-700 transition hover:bg-ink-50 dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-800"
              >
                Start writing
              </Link>
            </div>
            {contributors?.length > 0 && (
              <div className="mt-10 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {contributors.slice(0, 5).map((c) => (
                    <UserAvatar key={c.id} user={c} size="sm" ring />
                  ))}
                </div>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  Joined by <span className="font-medium text-ink-700 dark:text-ink-200">2,300+</span> writers this month
                </p>
              </div>
            )}
          </div>

          {featured ? (
            <Link
              to={`/blog/${featured.id}`}
              className="group relative block overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-soft-lg transition hover:-translate-y-1 dark:border-ink-800 dark:bg-ink-900"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">Featured today</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink-900 dark:text-white">{featured.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-ink-500 dark:text-ink-400">{featured.excerpt}</p>
              </div>
            </Link>
          ) : (
            <div className="rounded-3xl border border-dashed border-ink-200 bg-ink-50/70 p-8 text-center shadow-soft-lg dark:border-ink-700 dark:bg-ink-900/40">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">Community feed</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900 dark:text-white">Fresh stories are on the way.</h3>
              <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">Publish a post and it will appear here as soon as it goes live.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
