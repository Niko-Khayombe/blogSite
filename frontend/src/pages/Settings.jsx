import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Input } from "../components/ui/Input";
import Button from "../components/ui/Button";
import Modal from "../components/Modal/Modal";

function ToggleRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="pr-6">
        <p className="text-sm font-medium text-ink-800 dark:text-ink-100">{title}</p>
        {description && <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-400">{description}</p>}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-brand-600" : "bg-ink-200 dark:bg-ink-700"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [notifs, setNotifs] = useState({ comments: true, likes: true, digest: false, mentions: true });
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const changePassword = (e) => {
    e.preventDefault();
    const next = {};
    if (!passwordForm.current) next.current = "Enter your current password.";
    if (passwordForm.next.length < 6) next.next = "Use at least 6 characters.";
    if (passwordForm.confirm !== passwordForm.next) next.confirm = "Passwords don't match.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      showToast("Password updated.", "success");
      setPasswordForm({ current: "", next: "", confirm: "" });
    }
  };

  const deleteAccount = () => {
    showToast("Account deleted.", "success");
    logout();
    navigate("/");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Manage your account and preferences.</p>
      </div>

      <section className="rounded-2xl border border-ink-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-900">
        <h2 className="font-display text-base font-semibold text-ink-900 dark:text-white">Appearance</h2>
        <div className="mt-2 divide-y divide-ink-100 dark:divide-ink-800">
          <div className="flex items-center justify-between py-4">
            <div>
              <p className="text-sm font-medium text-ink-800 dark:text-ink-100">Dark mode</p>
              <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-400">Switch between light and dark themes.</p>
            </div>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 rounded-lg border border-ink-200 px-3 py-2 text-sm dark:border-ink-700"
            >
              {theme === "dark" ? <HiOutlineMoon className="h-4 w-4" /> : <HiOutlineSun className="h-4 w-4" />}
              {theme === "dark" ? "Dark" : "Light"}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-ink-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-900">
        <h2 className="font-display text-base font-semibold text-ink-900 dark:text-white">Notifications</h2>
        <div className="mt-2 divide-y divide-ink-100 dark:divide-ink-800">
          <ToggleRow title="Comments" description="Someone comments on your post." checked={notifs.comments} onChange={(v) => setNotifs({ ...notifs, comments: v })} />
          <ToggleRow title="Likes" description="Someone likes your post." checked={notifs.likes} onChange={(v) => setNotifs({ ...notifs, likes: v })} />
          <ToggleRow title="Mentions" description="Someone mentions you in a comment." checked={notifs.mentions} onChange={(v) => setNotifs({ ...notifs, mentions: v })} />
          <ToggleRow title="Weekly digest" description="A summary of top posts every Friday." checked={notifs.digest} onChange={(v) => setNotifs({ ...notifs, digest: v })} />
        </div>
      </section>

      <section className="rounded-2xl border border-ink-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-900">
        <h2 className="font-display text-base font-semibold text-ink-900 dark:text-white">Change password</h2>
        <form onSubmit={changePassword} className="mt-4 space-y-4">
          <Input label="Current password" type="password" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} error={errors.current} />
          <Input label="New password" type="password" value={passwordForm.next} onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })} error={errors.next} />
          <Input label="Confirm new password" type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} error={errors.confirm} />
          <Button type="submit">Update password</Button>
        </form>
      </section>

      <section className="rounded-2xl border border-red-200 bg-red-50/40 p-6 dark:border-red-900/40 dark:bg-red-950/10">
        <h2 className="font-display text-base font-semibold text-red-600 dark:text-red-400">Danger zone</h2>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Deleting your account removes all your posts and comments permanently.</p>
        <Button variant="danger" className="mt-4" onClick={() => setDeleteOpen(true)}>
          Delete account
        </Button>
      </section>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="Delete your account"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button variant="danger" disabled={confirmText !== "DELETE"} onClick={deleteAccount}>
              Delete permanently
            </Button>
          </>
        }
      >
        <p className="text-sm text-ink-500 dark:text-ink-400">
          This can't be undone. Type <span className="font-mono font-semibold">DELETE</span> to confirm.
        </p>
        <Input className="mt-3" value={confirmText} onChange={(e) => setConfirmText(e.target.value)} placeholder="DELETE" />
      </Modal>
    </div>
  );
}
