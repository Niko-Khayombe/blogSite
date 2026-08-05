import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlinePhoto, HiOutlineXMark } from "react-icons/hi2";
import { Input, TextArea } from "../components/ui/Input";
import Dropdown from "../components/ui/Dropdown";
import Button from "../components/ui/Button";
import { Tag } from "../components/ui/Badge";
import { useBlogData } from "../context/BlogContext";
import { useToast } from "../context/ToastContext";
import { uploadsApi } from "../services/api";

const categoryOptions = [];

export default function CreateBlog() {
  const { createBlog, categories } = useBlogData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [coverPreview, setCoverPreview] = useState("");
  const [coverFile, setCoverFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!categories.length) return;
    if (!categoryId || !categories.some((c) => c.id === categoryId)) {
      setCategoryId(categories[0].id);
    }
  }, [categories, categoryId]);

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      const clean = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
      if (!tags.includes(clean)) setTags([...tags, clean]);
      setTagInput("");
    }
  };

  const validate = () => {
    const next = {};
    if (!title.trim()) next.title = "Give your post a title.";
    if (!content.trim() || content.trim().length < 40) next.content = "Write at least a few sentences before publishing.";
    if (!categoryId) next.category = "Choose a category before publishing.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (status) => {
    if (status === "published" && !validate()) return;
    if (status === "draft" && !title.trim()) {
      setErrors({ title: "Give your draft a title so you can find it later." });
      return;
    }

    setSaving(true);
    try {
      let coverImage = undefined;
      if (coverFile) {
        try {
          const { data } = await uploadsApi.uploadImage(coverFile);
          coverImage = data?.url;
        } catch {
          showToast("Your cover image couldn't be uploaded; a default will be used instead.", "warning");
        }
      }

      const payload = {
        title: title.trim(),
        excerpt: content.trim().slice(0, 140) + "…",
        content: content.trim(),
        coverImage,
        categoryId: categoryId || categories[0]?.id,
        tags: tags.slice(0, 8),
        status,
      };

      await createBlog(payload);
      setCoverFile(null);
      setCoverPreview("");
      showToast(status === "draft" ? "Draft saved and ready for later." : "Your post is now live.", "success");
      navigate(status === "draft" ? "/dashboard" : "/blogs");
    } catch (err) {
      showToast(err?.message || "We couldn't publish your post right now.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">Write a new post</h1>
      <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Share something thoughtful, save a draft, or publish it instantly when it feels ready.</p>

      <div className="mt-8 space-y-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Featured image</label>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex aspect-[16/7] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-ink-200 bg-ink-50/60 transition hover:border-brand-400 dark:border-ink-700 dark:bg-ink-800/40"
          >
            {coverPreview ? (
              <img src={coverPreview} alt="Cover preview" className="h-full w-full object-cover" />
            ) : (
              <span className="flex flex-col items-center gap-2 text-ink-400">
                <HiOutlinePhoto className="h-8 w-8" />
                <span className="text-sm">Click to upload a cover image</span>
              </span>
            )}
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={onFileChange} className="hidden" />
        </div>

        <Input
          label="Title"
          placeholder="A title that makes someone want to click"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Content</label>
          <div className="mb-2 flex gap-1 rounded-t-lg border border-b-0 border-ink-200 bg-ink-50 px-2 py-1.5 text-xs text-ink-400 dark:border-ink-700 dark:bg-ink-800">
            <span className="rounded px-2 py-1 font-semibold">B</span>
            <span className="rounded px-2 py-1 italic">i</span>
            <span className="rounded px-2 py-1">H1</span>
            <span className="rounded px-2 py-1">"</span>
            <span className="rounded px-2 py-1">🔗</span>
            <span className="ml-auto self-center text-ink-300">Rich text editor — plug in your editor of choice here</span>
          </div>
          <TextArea
            rows={12}
            placeholder="Write your story…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            error={errors.content}
            className="rounded-t-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Category</label>
            <Dropdown options={categories.map((c) => ({ value: c.id, label: c.name }))} value={categoryId} onChange={setCategoryId} />
            {errors.category && <p className="mt-2 text-sm text-red-500">{errors.category}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">Tags</label>
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={addTag}
              placeholder="Type a tag and press Enter"
              className="w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100"
            />
            {tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full border border-ink-200 px-2.5 py-1 text-xs text-ink-600 dark:border-ink-700 dark:text-ink-300">
                    #{t}
                    <button onClick={() => setTags(tags.filter((x) => x !== t))} aria-label={`Remove tag ${t}`}>
                      <HiOutlineXMark className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-sm text-brand-700 dark:border-brand-900/40 dark:bg-brand-900/20 dark:text-brand-300">
          Tip: publish when your post is ready, or save it as a draft so you can refine it later.
        </div>

        <div className="flex justify-end gap-3 border-t border-ink-100 pt-6 dark:border-ink-800">
          <Button variant="outline" onClick={() => submit("draft")} loading={saving}>
            Save draft
          </Button>
          <Button onClick={() => submit("published")} loading={saving}>
            Publish
          </Button>
        </div>
      </div>
    </div>
  );
}
