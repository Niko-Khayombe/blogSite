import { useState } from "react";
import { HiOutlinePencil, HiOutlineGlobeAlt } from "react-icons/hi2";
import { FaXTwitter, FaGithub } from "react-icons/fa6";
import { useAuth } from "../context/AuthContext";
import { useBlogData } from "../context/BlogContext";
import UserAvatar from "../components/ui/UserAvatar";
import BlogCard from "../components/BlogCard/BlogCard";
import Button from "../components/ui/Button";
import Modal from "../components/Modal/Modal";
import { Input, TextArea } from "../components/ui/Input";
import { useToast } from "../context/ToastContext";
import EmptyState from "../components/EmptyState/EmptyState";
import { HiOutlineDocumentText } from "react-icons/hi2";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { blogs } = useBlogData();
  const { showToast } = useToast();
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({ name: user.name, bio: user.bio || "" });

  const myPosts = blogs.slice(0, 4);

  const saveProfile = (e) => {
    e.preventDefault();
    updateProfile(form);
    showToast("Profile updated.", "success");
    setEditOpen(false);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-ink-100 bg-white p-8 text-center dark:border-ink-800 dark:bg-ink-900 sm:flex-row sm:text-left">
        <UserAvatar user={user} size="xl" />
        <div className="flex-1">
          <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">{user.name}</h1>
          <p className="text-sm text-ink-400">@{user.username}</p>
          <p className="mt-2 text-sm text-ink-600 dark:text-ink-300">{user.bio}</p>
          <div className="mt-3 flex justify-center gap-4 text-sm text-ink-500 dark:text-ink-400 sm:justify-start">
            <span><strong className="text-ink-800 dark:text-ink-100">{user.followers}</strong> followers</span>
            <span><strong className="text-ink-800 dark:text-ink-100">{user.following}</strong> following</span>
          </div>
          <div className="mt-3 flex justify-center gap-3 sm:justify-start">
            {user.social?.twitter && (
              <a href="#" className="text-ink-400 hover:text-brand-600 dark:hover:text-brand-400"><FaXTwitter className="h-4 w-4" /></a>
            )}
            {user.social?.github && (
              <a href="#" className="text-ink-400 hover:text-brand-600 dark:hover:text-brand-400"><FaGithub className="h-4 w-4" /></a>
            )}
            {user.social?.website && (
              <a href="#" className="text-ink-400 hover:text-brand-600 dark:hover:text-brand-400"><HiOutlineGlobeAlt className="h-4 w-4" /></a>
            )}
          </div>
        </div>
        <Button variant="outline" onClick={() => setEditOpen(true)}>
          <HiOutlinePencil className="h-4 w-4" /> Edit profile
        </Button>
      </div>

      <h2 className="mt-10 font-display text-xl font-semibold text-ink-900 dark:text-white">Published articles</h2>
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {myPosts.length === 0 ? (
          <div className="sm:col-span-2">
            <EmptyState icon={HiOutlineDocumentText} title="Nothing published yet" description="Articles you publish will appear on your profile." />
          </div>
        ) : (
          myPosts.map((b) => <BlogCard key={b.id} blog={b} />)
        )}
      </div>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit profile"
        footer={
          <>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button onClick={saveProfile}>Save changes</Button>
          </>
        }
      >
        <form onSubmit={saveProfile} className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextArea label="Bio" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </form>
      </Modal>
    </div>
  );
}
