import { Link } from "react-router-dom";
import { HiHeart, HiOutlineHeart, HiOutlineChatBubbleOvalLeft, HiBookmark, HiOutlineBookmark } from "react-icons/hi2";
import { Badge } from "../ui/Badge";
import UserAvatar from "../ui/UserAvatar";
import ReadingDial from "../ui/ReadingDial";
import { formatDate, formatCount } from "../../utils/format";
import { categories } from "../../data/categories";
import { useBlogData } from "../../context/BlogContext";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function BlogCard({ blog, layout = "grid" }) {
  const category = blog.category || categories.find((c) => c.id === blog.categoryId);
  const author = blog.author || null;
  const { likedIds, bookmarkedIds, toggleLike, toggleBookmark } = useBlogData();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const isLiked = likedIds.has(blog.id);
  const isBookmarked = bookmarkedIds.has(blog.id);

  const guard = (fn, message) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      showToast("Sign in to " + message, "info");
      return;
    }
    fn(blog.id);
  };

  const isRow = layout === "row";

  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-ink-100 bg-white transition hover:-translate-y-1 hover:shadow-soft-lg dark:border-ink-800 dark:bg-ink-900 ${
        isRow ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      <Link to={`/blog/${blog.id}`} className={`block overflow-hidden ${isRow ? "sm:w-64 shrink-0" : "aspect-[16/10]"}`}>
        <img
          src={blog.coverImage}
          alt={blog.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <Link to={`/categories?c=${category.slug}`} onClick={(e) => e.stopPropagation()}>
            <Badge color={category.color}>{category.name}</Badge>
          </Link>
        )}
        <Link to={`/blog/${blog.id}`}>
          <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-ink-900 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
            {blog.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-3 text-sm text-ink-500 dark:text-ink-400">{blog.excerpt}</p>

        <div className="mt-4 flex items-center gap-2.5">
          <UserAvatar user={author} size="sm" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink-700 dark:text-ink-200">{author?.name}</p>
            <p className="text-xs text-ink-400">{formatDate(blog.publishedAt)}</p>
          </div>
          <div className="ml-auto">
            <ReadingDial minutes={blog.readingTime} />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-ink-100 pt-4 text-sm text-ink-500 dark:border-ink-800 dark:text-ink-400">
          <button
            onClick={guard(toggleLike, "like this post.")}
            className="flex items-center gap-1.5 transition hover:text-red-500"
            aria-pressed={isLiked}
            aria-label="Like post"
          >
            {isLiked ? <HiHeart className="h-4 w-4 text-red-500" /> : <HiOutlineHeart className="h-4 w-4" />}
            {formatCount(blog.likes)}
          </button>
          <Link to={`/blog/${blog.id}#comments`} className="flex items-center gap-1.5 hover:text-brand-600 dark:hover:text-brand-400">
            <HiOutlineChatBubbleOvalLeft className="h-4 w-4" />
            {blog.commentsCount}
          </Link>
          <button
            onClick={guard(toggleBookmark, "bookmark this post.")}
            className="ml-auto transition hover:text-brand-600 dark:hover:text-brand-400"
            aria-pressed={isBookmarked}
            aria-label="Bookmark post"
          >
            {isBookmarked ? <HiBookmark className="h-4 w-4 text-brand-600 dark:text-brand-400" /> : <HiOutlineBookmark className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </article>
  );
}
