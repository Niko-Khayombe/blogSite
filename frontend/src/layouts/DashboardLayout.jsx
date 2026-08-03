import { NavLink, Outlet } from "react-router-dom";
import {
  HiOutlineSquares2X2,
  HiOutlinePencilSquare,
  HiOutlineBookmark,
  HiOutlineUser,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const links = [
  { to: "/dashboard", label: "Overview", icon: HiOutlineSquares2X2, end: true },
  { to: "/dashboard/create", label: "Write", icon: HiOutlinePencilSquare },
  { to: "/bookmarks", label: "Bookmarks", icon: HiOutlineBookmark },
  { to: "/profile", label: "Profile", icon: HiOutlineUser },
  { to: "/settings", label: "Settings", icon: HiOutlineCog6Tooth },
];

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <aside className="hidden w-56 shrink-0 md:block">
          <nav className="sticky top-24 space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                      : "text-ink-600 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-ink-800"
                  }`
                }
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
}
