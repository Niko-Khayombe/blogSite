import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import { blogsApi, bookmarksApi, categoriesApi, commentsApi, likesApi } from "../services/api";

const BlogContext = createContext(null);

export const normalizeBlog = (blog) => ({
  ...blog,
  id: blog.id,
  slug: blog.slug,
  title: blog.title,
  excerpt: blog.excerpt || "",
  content: blog.content || "",
  coverImage: blog.coverImage || "https://picsum.photos/id/180/1200/700",
  categoryId: blog.category?.id || blog.categoryId || "uncategorized",
  category: blog.category || null,
  authorId: blog.author?.id || blog.authorId || blog.authorId || null,
  author: blog.author
    ? {
        id: blog.author.id,
        name: blog.author.name,
        username: blog.author.username,
        avatar: blog.author.avatar,
        bio: blog.author.bio,
        email: blog.author.email,
      }
    : null,
  tags: Array.isArray(blog.tags)
    ? blog.tags.map((tag) => (typeof tag === "string" ? tag : tag.tag?.name || tag.name || "")).filter(Boolean)
    : [],
  likes: blog.likes ?? blog._count?.likes ?? 0,
  commentsCount: blog.commentsCount ?? blog._count?.comments ?? 0,
  publishedAt: blog.publishedAt || blog.createdAt || new Date().toISOString(),
  readingTime: blog.readingTime || 3,
  status: (blog.status || "PUBLISHED").toLowerCase(),
  isLiked: Boolean(blog.isLiked),
  isBookmarked: Boolean(blog.isBookmarked),
});

const normalizeCategory = (category) => ({
  id: category.id,
  name: category.name,
  slug: category.slug,
  description: category.description || "",
  color: category.color || "brand",
  count: category._count?.blogs || category.count || 0,
});

export function BlogProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [drafts, setDrafts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [likedIds, setLikedIds] = useState(() => new Set());
  const [bookmarkedIds, setBookmarkedIds] = useState(() => new Set());
  const [commentsByBlog, setCommentsByBlog] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [blogsResponse, categoriesResponse, bookmarksResponse] = await Promise.allSettled([
          blogsApi.list({ limit: 50, status: "PUBLISHED" }),
          categoriesApi.list(),
          isAuthenticated ? bookmarksApi.list({ limit: 50 }) : Promise.resolve({ value: { data: { data: [] } } }),
        ]);

        const fetchedBlogs = blogsResponse.status === "fulfilled"
          ? (blogsResponse.value?.data?.data || blogsResponse.value?.data || []).map(normalizeBlog)
          : [];
        const fetchedDrafts = isAuthenticated && user?.id
          ? (await blogsApi.list({ limit: 50, status: "DRAFT", authorId: user.id }).catch(() => ({ data: { data: [] } }))).data?.data || []
          : [];

        const fetchedCategories = categoriesResponse.status === "fulfilled"
          ? (categoriesResponse.value?.data?.data || categoriesResponse.value?.data || []).map(normalizeCategory)
          : [];

        const normalizedDrafts = (fetchedDrafts || []).map(normalizeBlog);
        const bookmarkList = bookmarksResponse.status === "fulfilled"
          ? (bookmarksResponse.value?.data?.data || bookmarksResponse.value?.data || [])
          : [];
        const bookmarkIds = new Set(bookmarkList.map((item) => item.blogId || item.id));

        setBlogs(fetchedBlogs);
        setDrafts(normalizedDrafts);
        setCategories(fetchedCategories);
        setBookmarkedIds(bookmarkIds);
        setLikedIds(new Set(fetchedBlogs.filter((blog) => blog.isLiked).map((blog) => blog.id)));
      } catch (err) {
        setError(err?.message || "We couldn’t load the latest content. Please refresh and try again.");
        setBlogs([]);
        setDrafts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [isAuthenticated, user?.id]);

  const toggleLike = async (blogId) => {
    const isLiked = likedIds.has(blogId);
    setLikedIds((prev) => {
      const next = new Set(prev);
      isLiked ? next.delete(blogId) : next.add(blogId);
      return next;
    });

    setBlogs((prev) => prev.map((blog) => (blog.id === blogId ? { ...blog, likes: Math.max(0, blog.likes + (isLiked ? -1 : 1)) } : blog)));

    try {
      if (isLiked) await likesApi.unlike(blogId);
      else await likesApi.like(blogId);
    } catch {
      setLikedIds((prev) => {
        const next = new Set(prev);
        isLiked ? next.add(blogId) : next.delete(blogId);
        return next;
      });
    }
  };

  const toggleBookmark = async (blogId) => {
    const isBookmarked = bookmarkedIds.has(blogId);
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      isBookmarked ? next.delete(blogId) : next.add(blogId);
      return next;
    });

    try {
      if (isBookmarked) await bookmarksApi.remove(blogId);
      else await bookmarksApi.add(blogId);
    } catch {
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        isBookmarked ? next.add(blogId) : next.delete(blogId);
        return next;
      });
    }
  };

  const addComment = async (blogId, body, authorId) => {
    const { data } = await commentsApi.create({ blogId, body });
    const comment = {
      id: data?.id || `cm-${Date.now()}`,
      blogId,
      authorId,
      body,
      createdAt: data?.createdAt || new Date().toISOString(),
      likes: 0,
      author: data?.author || null,
    };
    setCommentsByBlog((prev) => ({ ...prev, [blogId]: [comment, ...(prev[blogId] || [])] }));
    setBlogs((prev) => prev.map((blog) => (blog.id === blogId ? { ...blog, commentsCount: blog.commentsCount + 1 } : blog)));
    return comment;
  };

  const editComment = (blogId, commentId, body) => {
    setCommentsByBlog((prev) => ({
      ...prev,
      [blogId]: (prev[blogId] || []).map((comment) => (comment.id === commentId ? { ...comment, body } : comment)),
    }));
  };

  const deleteComment = (blogId, commentId) => {
    setCommentsByBlog((prev) => ({
      ...prev,
      [blogId]: (prev[blogId] || []).filter((comment) => comment.id !== commentId),
    }));
    setBlogs((prev) => prev.map((blog) => (blog.id === blogId ? { ...blog, commentsCount: Math.max(0, blog.commentsCount - 1) } : blog)));
  };

  const createBlog = async (blog) => {
    const payload = {
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      coverImage: blog.coverImage && !blog.coverImage.startsWith("blob:") ? blog.coverImage : undefined,
      categoryId: blog.categoryId,
      tags: blog.tags || [],
      status: blog.status === "draft" ? "DRAFT" : "PUBLISHED",
    };
    if (!payload.coverImage) delete payload.coverImage;
    const { data } = await blogsApi.create(payload);
    const newBlog = normalizeBlog(data);
    if (newBlog.status === "draft") {
      setDrafts((prev) => [newBlog, ...prev]);
    } else {
      setBlogs((prev) => [newBlog, ...prev]);
    }
    return newBlog;
  };

  const updateBlog = async (blogId, updates) => {
    const payload = {
      title: updates.title,
      excerpt: updates.excerpt,
      content: updates.content,
      coverImage: updates.coverImage && !updates.coverImage.startsWith("blob:") ? updates.coverImage : undefined,
      categoryId: updates.categoryId,
      tags: updates.tags || [],
      status: updates.status === "draft" ? "DRAFT" : "PUBLISHED",
    };
    if (!payload.coverImage) delete payload.coverImage;
    const { data } = await blogsApi.update(blogId, payload);
    const nextBlog = normalizeBlog(data);
    setBlogs((prev) => prev.map((blog) => (blog.id === blogId ? nextBlog : blog)));
    setDrafts((prev) => prev.map((draft) => (draft.id === blogId ? nextBlog : draft)));
    return nextBlog;
  };

  const deleteBlog = async (blogId) => {
    await blogsApi.remove(blogId);
    setBlogs((prev) => prev.filter((blog) => blog.id !== blogId));
    setDrafts((prev) => prev.filter((draft) => draft.id !== blogId));
  };

  const value = useMemo(
    () => ({
      blogs,
      drafts,
      categories,
      likedIds,
      bookmarkedIds,
      commentsByBlog,
      loading,
      error,
      toggleLike,
      toggleBookmark,
      addComment,
      editComment,
      deleteComment,
      createBlog,
      updateBlog,
      deleteBlog,
    }),
    [blogs, drafts, categories, likedIds, bookmarkedIds, commentsByBlog, loading, error]
  );

  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}

export function useBlogData() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error("useBlogData must be used within BlogProvider");
  return ctx;
}
