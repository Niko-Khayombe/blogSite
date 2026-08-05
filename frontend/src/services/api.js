import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;
const baseURL = apiUrl ? `https://${apiUrl}/api` : "/api";

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = window.localStorage.getItem("Konekt-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- Auth ---
export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  getProfile: () => api.get("/auth/profile"),
  updateProfile: (payload) => api.put("/auth/profile", payload),
  forgotPassword: (payload) => api.post("/auth/forgot-password", payload),
  resetPassword: (payload) => api.post("/auth/reset-password", payload),
};

// --- Blogs ---
export const blogsApi = {
  list: (params) => api.get("/blogs", { params }),
  getById: (id) => api.get(`/blogs/${id}`),
  create: (payload) => api.post("/blogs", payload),
  update: (id, payload) => api.patch(`/blogs/${id}`, payload),
  remove: (id) => api.delete(`/blogs/${id}`),
};

// --- Categories ---
export const categoriesApi = {
  list: () => api.get("/categories"),
  getById: (id) => api.get(`/categories/${id}`),
};

// --- Comments ---
export const commentsApi = {
  listByBlog: (blogId) => api.get(`/comments/blog/${blogId}`),
  create: (payload) => api.post("/comments", payload),
  update: (id, payload) => api.patch(`/comments/${id}`, payload),
  remove: (id) => api.delete(`/comments/${id}`),
};

// --- Likes ---
export const likesApi = {
  like: (blogId) => api.post(`/likes/${blogId}`),
  unlike: (blogId) => api.delete(`/likes/${blogId}`),
};

// --- Bookmarks ---
export const bookmarksApi = {
  list: (params) => api.get("/bookmarks", { params }),
  add: (blogId) => api.post(`/bookmarks/${blogId}`),
  remove: (blogId) => api.delete(`/bookmarks/${blogId}`),
};

// --- Uploads ---
export const uploadsApi = {
  uploadImage: (file) => {
    const form = new FormData();
    form.append("file", file);
    return api.post("/uploads/image", form, {
      headers: { "Content-Type": undefined },
    });
  },
};

export default api;
