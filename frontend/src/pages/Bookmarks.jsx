import { HiOutlineBookmark } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { useBlogData } from "../context/BlogContext";
import BlogCard from "../components/BlogCard/BlogCard";
import EmptyState from "../components/EmptyState/EmptyState";
import Button from "../components/ui/Button";

export default function Bookmarks() {
  const { blogs, bookmarkedIds } = useBlogData();
  const saved = blogs.filter((b) => bookmarkedIds.has(b.id));

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">Your bookmarks</h1>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
        {saved.length} article{saved.length !== 1 && "s"} saved for later.
      </p>

      <div className="mt-8">
        {saved.length === 0 ? (
          <EmptyState
            icon={HiOutlineBookmark}
            title="No bookmarks yet"
            description="Tap the bookmark icon on any article to save it here for later."
            action={
              <Button as={Link} to="/blogs">
                Browse articles
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
