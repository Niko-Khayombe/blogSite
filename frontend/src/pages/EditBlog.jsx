import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiOutlineTrash } from "react-icons/hi2";
import { Input, TextArea } from "../components/ui/Input";
import Dropdown from "../components/ui/Dropdown";
import Button from "../components/ui/Button";
import Modal from "../components/Modal/Modal";
import { categories } from "../data/categories";
import { useBlogData } from "../context/BlogContext";
import { useToast } from "../context/ToastContext";
import NotFound from "./NotFound";

const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

export default function EditBlog() {
  const { id } = useParams();
  const { blogs, drafts, updateBlog, deleteBlog } = useBlogData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const existing = [...blogs, ...drafts].find((b) => b.id === id);
  const [form, setForm] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) {
      setForm({
        title: existing.title,
        content: existing.content || "",
        excerpt: existing.excerpt || "",
        categoryId: existing.categoryId,
        coverImage: existing.coverImage || "",
        status: existing.status || "published",
      });
    }
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!existing) return <NotFound />;
  if (!form) return null;

  const save = (status) => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      updateBlog(existing.id, { ...form, status });
      showToast(status === "draft" ? "Draft updated." : "Changes published.", "success");
      navigate("/dashboard");
    }, 500);
  };

  const confirmDelete = () => {
    deleteBlog(existing.id);
    showToast("Post deleted.", "success");
    setConfirmOpen(false);
    navigate("/dashboard");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">Edit post</h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Update your work — changes save when you publish.</p>
        </div>
        <button
          onClick={() => setConfirmOpen(true)}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          <HiOutlineTrash className="h-4 w-4" /> Delete
        </button>
      </div>

      <div className="mt-8 space-y-6">
        {form.coverImage && (
          <img src={form.coverImage} alt="" className="aspect-[16/7] w-full rounded-xl object-cover" />
        )}
        <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <TextArea
          label="Content"
          rows={12}
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Category</label>
          <Dropdown
            options={categoryOptions}
            value={form.categoryId}
            onChange={(v) => setForm({ ...form, categoryId: v })}
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-ink-100 pt-6 dark:border-ink-800">
          <Button variant="outline" onClick={() => save("draft")} loading={saving}>
            Save as draft
          </Button>
          <Button onClick={() => save("published")} loading={saving}>
            Publish changes
          </Button>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete this post?"
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          </>
        }
      >
        <p className="text-sm text-ink-500 dark:text-ink-400">
          This can't be undone. The post will be permanently removed.
        </p>
      </Modal>
    </div>
  );
}
