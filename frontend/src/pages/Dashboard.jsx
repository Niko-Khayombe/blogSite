import { Link } from "react-router-dom";
import {
  HiOutlineDocumentText,
  HiOutlineCheckCircle,
  HiOutlinePencilSquare,
  HiOutlineHeart,
  HiOutlineChatBubbleOvalLeft,
  HiArrowRight,
  HiOutlinePlus,
} from "react-icons/hi2";
import { useAuth } from "../context/AuthContext";
import { useBlogData } from "../context/BlogContext";
import { users } from "../data/users";
import { formatDate, formatCount } from "../utils/format";
import Button from "../components/ui/Button";
import EmptyState from "../components/EmptyState/EmptyState";

function StatCard({ icon: Icon, label, value, color = "brand" }) {
  const colors = {
    brand: "bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400",
    indigo: "bg-indigo-50 text-indigo-signal dark:bg-indigo-900/30 dark:text-indigo-300",
    emerald: "bg-emerald-50 text-emerald-signal dark:bg-emerald-900/30 dark:text-emerald-300",
  };
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors[color]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-3 font-display text-2xl font-semibold text-ink-900 dark:text-white">{value}</p>
      <p className="text-sm text-ink-500 dark:text-ink-400">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { blogs, drafts } = useBlogData();

  // Treat the current mock user as the author of the first few seeded posts
  // so the dashboard has something meaningful to show.
  const myBlogs = blogs.slice(0, 4);
  const totalLikes = myBlogs.reduce((sum, b) => sum + b.likes, 0);
  const totalComments = myBlogs.reduce((sum, b) => sum + b.commentsCount, 0);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Here's how your writing is doing.</p>
        </div>
        <Button as={Link} to="/dashboard/create">
          <HiOutlinePlus className="h-4 w-4" /> New post
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={HiOutlineDocumentText} label="Published posts" value={myBlogs.length} />
        <StatCard icon={HiOutlinePencilSquare} label="Drafts" value={drafts.length} color="indigo" />
        <StatCard icon={HiOutlineHeart} label="Total likes" value={formatCount(totalLikes)} color="emerald" />
        <StatCard icon={HiOutlineChatBubbleOvalLeft} label="Comments received" value={totalComments} />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold text-ink-900 dark:text-white">Recent posts</h2>
        <Link to="/dashboard/create" className="flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400">
          Write something new <HiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-ink-100 dark:border-ink-800">
        {myBlogs.length === 0 ? (
          <EmptyState
            icon={HiOutlineDocumentText}
            title="No posts yet"
            description="Your published articles will show up here."
            action={
              <Button as={Link} to="/dashboard/create" size="sm">
                Write your first post
              </Button>
            }
          />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-ink-50 text-xs uppercase tracking-wide text-ink-400 dark:bg-ink-800/60">
              <tr>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">Published</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">Likes</th>
                <th className="hidden px-5 py-3 font-medium sm:table-cell">Comments</th>
                <th className="px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
              {myBlogs.map((b) => (
                <tr key={b.id} className="bg-white dark:bg-ink-900">
                  <td className="px-5 py-3.5 font-medium text-ink-800 dark:text-ink-100">
                    <Link to={`/blog/${b.id}`} className="line-clamp-1 hover:text-brand-600 dark:hover:text-brand-400">
                      {b.title}
                    </Link>
                  </td>
                  <td className="hidden px-5 py-3.5 text-ink-500 dark:text-ink-400 sm:table-cell">{formatDate(b.publishedAt)}</td>
                  <td className="hidden px-5 py-3.5 text-ink-500 dark:text-ink-400 sm:table-cell">{b.likes}</td>
                  <td className="hidden px-5 py-3.5 text-ink-500 dark:text-ink-400 sm:table-cell">{b.commentsCount}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Link to={`/dashboard/edit/${b.id}`} className="text-xs font-medium text-brand-600 dark:text-brand-400">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {drafts.length > 0 && (
        <>
          <h2 className="mt-10 font-display text-lg font-semibold text-ink-900 dark:text-white">Drafts</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {drafts.map((d) => (
              <div key={d.id} className="rounded-2xl border border-dashed border-ink-200 p-4 dark:border-ink-700">
                <div className="flex items-center gap-2 text-xs text-ink-400">
                  <HiOutlineCheckCircle className="h-4 w-4" /> Draft · updated {formatDate(d.updatedAt)}
                </div>
                <h3 className="mt-2 font-display font-semibold text-ink-800 dark:text-ink-100">{d.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-ink-500 dark:text-ink-400">{d.excerpt}</p>
                <Link to={`/dashboard/edit/${d.id}`} className="mt-3 inline-block text-sm font-medium text-brand-600 dark:text-brand-400">
                  Continue writing →
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
