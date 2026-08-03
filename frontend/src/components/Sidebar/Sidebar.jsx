import { Link } from "react-router-dom";
import { Tag } from "../ui/Badge";
import UserAvatar from "../ui/UserAvatar";
import { categories } from "../../data/categories";

export function CategoriesSidebar({ active }) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
      <h3 className="font-display text-base font-semibold text-ink-900 dark:text-white">Categories</h3>
      <ul className="mt-3 space-y-1">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              to={`/categories?c=${c.slug}`}
              className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-sm transition ${
                active === c.slug
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                  : "text-ink-600 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-ink-800"
              }`}
            >
              {c.name}
              <span className="text-xs text-ink-400">{c.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AuthorCard({ author }) {
  if (!author) return null;
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 text-center dark:border-ink-800 dark:bg-ink-900">
      <UserAvatar user={author} size="lg" className="mx-auto" />
      <h3 className="mt-3 font-display text-base font-semibold text-ink-900 dark:text-white">{author.name}</h3>
      <p className="text-sm text-ink-400">@{author.username}</p>
      <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">{author.bio}</p>
      <div className="mt-4 flex justify-center gap-4 text-sm">
        <div>
          <p className="font-semibold text-ink-800 dark:text-ink-100">{author.followers.toLocaleString()}</p>
          <p className="text-xs text-ink-400">Followers</p>
        </div>
        <div>
          <p className="font-semibold text-ink-800 dark:text-ink-100">{author.following}</p>
          <p className="text-xs text-ink-400">Following</p>
        </div>
      </div>
    </div>
  );
}

export function TagsCloud({ tags, onSelect }) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
      <h3 className="font-display text-base font-semibold text-ink-900 dark:text-white">Popular tags</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((t) => (
          <Tag key={t} onClick={onSelect ? () => onSelect(t) : undefined}>
            {t}
          </Tag>
        ))}
      </div>
    </div>
  );
}
