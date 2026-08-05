import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  HiHeart,
  HiOutlineHeart,
  HiBookmark,
  HiOutlineBookmark,
  HiOutlineShare,
} from "react-icons/hi2";
import { FaXTwitter, FaLinkedinIn, FaLink } from "react-icons/fa6";
import { useBlogData, normalizeBlog } from "../context/BlogContext";
import { blogsApi } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { users } from "../data/users";
import { categories } from "../data/categories";
import { formatDate } from "../utils/format";
import { Badge, Tag } from "../components/ui/Badge";
import ReadingDial from "../components/ui/ReadingDial";
import { PageLoader } from "../components/Loader/Loader";
import { AuthorCard } from "../components/Sidebar/Sidebar";
import BlogCard from "../components/BlogCard/BlogCard";
import CommentCard from "../components/Comment/Comment";
import { TextArea } from "../components/ui/Input";
import Button from "../components/ui/Button";
import NotFound from "./NotFound";
import { HiOutlineChatBubbleOvalLeft } from "react-icons/hi2";

export default function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { blogs, likedIds, bookmarkedIds, toggleLike, toggleBookmark, commentsByBlog, addComment, editComment, deleteComment } =
    useBlogData();
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const [commentText, setCommentText] = useState("");
  const [shareOpen, setShareOpen] = useState(false);
  const [apiBlog, setApiBlog] = useState(null);
  const [loading, setLoading] = useState(false);
  const fetchedRef = useRef(false);

  const cached = blogs.find((b) => b.id === id);
  const blog = cached || apiBlog;

  useEffect(() => {
    if (cached || fetchedRef.current) return;
    fetchedRef.current = true;
    setLoading(true);
    blogsApi
      .getById(id)
      .then(({ data }) => setApiBlog(normalizeBlog(data?.data ?? data)))
      .catch(() => setApiBlog(null))
      .finally(() => setLoading(false));
  }, [id, cached]);

  if (loading && !blog) return <PageLoader />;
  if (!blog) return <NotFound />;

  const author = blog.author || users.find((u) => u.id === blog.authorId);
  const category = blog.category || categories.find((c) => c.id === blog.categoryId);
  const comments = commentsByBlog[blog.id] || [];
  const related = blogs.filter((b) => b.categoryId === blog.categoryId && b.id !== blog.id).slice(0, 3);

  const isLiked = likedIds.has(blog.id);
  const isBookmarked = bookmarkedIds.has(blog.id);

  const requireAuth = (action) => {
    if (!isAuthenticated) {
      showToast("Sign in to continue.", "info");
      return false;
    }
    action();
    return true;
  };

  const onSubmitComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    requireAuth(async () => {
      await addComment(blog.id, commentText.trim(), user?.id);
      setCommentText("");
      showToast("Comment posted.", "success");
    });
  };

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("Link copied to clipboard.", "success");
    setShareOpen(false);
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      {category && (
        <Link to={`/categories?c=${category.slug}`}>
          <Badge color={category.color}>{category.name}</Badge>
        </Link>
      )}
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink-900 dark:text-white sm:text-4xl">
        {blog.title}
      </h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-ink-100 py-4 dark:border-ink-800">
        <button onClick={() => navigate(`/profile`)} className="flex items-center gap-3 text-left">
          <img src={author?.avatar} alt={author?.name} className="h-11 w-11 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{author?.name}</p>
            <p className="text-xs text-ink-400">{formatDate(blog.publishedAt)}</p>
          </div>
        </button>
        <ReadingDial minutes={blog.readingTime} size={34} />
      </div>

      <img src={blog.coverImage} alt={blog.title} className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover shadow-soft" />

      <div className="prose-content mt-8 space-y-5 text-[17px] leading-8 text-ink-700 dark:text-ink-300">
        {blog.content.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {blog.tags.map((t) => (
          <Tag key={t} onClick={() => navigate(`/blogs?q=${t}`)}>
            {t}
          </Tag>
        ))}
      </div>

      <div className="sticky bottom-4 z-10 mt-10 flex items-center justify-between rounded-2xl border border-ink-100 bg-white/95 px-5 py-3.5 shadow-soft-lg backdrop-blur dark:border-ink-800 dark:bg-ink-900/95">
        <div className="flex items-center gap-5">
          <button
            onClick={() => requireAuth(() => toggleLike(blog.id))}
            className="flex items-center gap-1.5 text-sm text-ink-600 transition hover:text-red-500 dark:text-ink-300"
          >
            {isLiked ? <HiHeart className="h-5 w-5 text-red-500" /> : <HiOutlineHeart className="h-5 w-5" />}
            {blog.likes}
          </button>
          <a href="#comments" className="flex items-center gap-1.5 text-sm text-ink-600 dark:text-ink-300">
            <HiOutlineChatBubbleOvalLeft className="h-5 w-5" />
            {blog.commentsCount}
          </a>
        </div>
        <div className="relative flex items-center gap-3">
          <button
            onClick={() => requireAuth(() => toggleBookmark(blog.id))}
            className="text-ink-600 transition hover:text-brand-600 dark:text-ink-300 dark:hover:text-brand-400"
            aria-label="Bookmark"
          >
            {isBookmarked ? <HiBookmark className="h-5 w-5 text-brand-600 dark:text-brand-400" /> : <HiOutlineBookmark className="h-5 w-5" />}
          </button>
          <button onClick={() => setShareOpen((o) => !o)} className="text-ink-600 hover:text-brand-600 dark:text-ink-300 dark:hover:text-brand-400" aria-label="Share">
            <HiOutlineShare className="h-5 w-5" />
          </button>
          {shareOpen && (
            <div className="absolute bottom-10 right-0 flex gap-2 rounded-xl border border-ink-100 bg-white p-2 shadow-soft-lg dark:border-ink-800 dark:bg-ink-900">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-ink-50 dark:hover:bg-ink-800" aria-label="Share on X">
                <FaXTwitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-ink-50 dark:hover:bg-ink-800" aria-label="Share on LinkedIn">
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <button onClick={copyLink} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-ink-50 dark:hover:bg-ink-800" aria-label="Copy link">
                <FaLink className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <AuthorCard author={author} />

      <section id="comments" className="mt-12 scroll-mt-24">
        <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-white">
          {comments.length} Comment{comments.length !== 1 && "s"}
        </h2>

        <form onSubmit={onSubmitComment} className="mt-5 space-y-3">
          <TextArea
            rows={3}
            placeholder={isAuthenticated ? "Add to the discussion…" : "Sign in to comment…"}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={!isAuthenticated}
          />
          <div className="flex justify-end">
            <Button type="submit" size="sm" disabled={!isAuthenticated}>
              Post comment
            </Button>
          </div>
        </form>

        <div className="mt-8 space-y-6">
          {comments.length === 0 ? (
            <p className="text-sm text-ink-400">Be the first to leave a comment.</p>
          ) : (
            comments.map((c) => (
              <CommentCard
                key={c.id}
                comment={c}
                onEdit={(id, body) => editComment(blog.id, id, body)}
                onDelete={(id) => {
                  deleteComment(blog.id, id);
                  showToast("Comment deleted.", "success");
                }}
              />
            ))
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-white">Related articles</h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((b) => (
              <BlogCard key={b.id} blog={b} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
