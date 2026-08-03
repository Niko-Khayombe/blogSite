import { useState } from "react";
import { HiOutlineHeart, HiHeart, HiOutlinePencil, HiOutlineTrash } from "react-icons/hi2";
import UserAvatar from "../ui/UserAvatar";
import { TextArea } from "../ui/Input";
import Button from "../ui/Button";
import { timeAgo } from "../../utils/format";
import { users } from "../../data/users";
import { useAuth } from "../../context/AuthContext";

export default function CommentCard({ comment, onEdit, onDelete }) {
  const author = users.find((u) => u.id === comment.authorId);
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(comment.body);

  const isOwner = user && user.id === comment.authorId;

  const saveEdit = () => {
    onEdit(comment.id, draft);
    setEditing(false);
  };

  return (
    <div className="flex gap-3">
      <UserAvatar user={author} size="sm" />
      <div className="flex-1">
        <div className="rounded-2xl bg-ink-50 px-4 py-3 dark:bg-ink-800">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{author?.name}</p>
            <p className="text-xs text-ink-400">{timeAgo(comment.createdAt)}</p>
          </div>
          {editing ? (
            <div className="mt-2 space-y-2">
              <TextArea value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} />
              <div className="flex gap-2">
                <Button size="sm" onClick={saveEdit}>Save</Button>
                <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>Cancel</Button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{comment.body}</p>
          )}
        </div>
        <div className="mt-1.5 flex items-center gap-4 px-1 text-xs text-ink-400">
          <button
            onClick={() => setLiked((l) => !l)}
            className="flex items-center gap-1 hover:text-red-500"
          >
            {liked ? <HiHeart className="h-3.5 w-3.5 text-red-500" /> : <HiOutlineHeart className="h-3.5 w-3.5" />}
            {comment.likes + (liked ? 1 : 0)}
          </button>
          {isOwner && !editing && (
            <>
              <button onClick={() => setEditing(true)} className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400">
                <HiOutlinePencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button onClick={() => onDelete(comment.id)} className="flex items-center gap-1 hover:text-red-500">
                <HiOutlineTrash className="h-3.5 w-3.5" /> Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
