import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HiOutlineMoon,
  HiOutlineSun,
  HiOutlineBars3,
  HiXMark,
  HiOutlineBookmark,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import UserAvatar from "../ui/UserAvatar";
import Button from "../ui/Button";
import SearchBar from "../SearchBar/SearchBar";

const navLinks = [
  { to: "/blogs", label: "Blogs" },
  { to: "/categories", label: "Categories" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `link-underline text-sm font-medium ${
      isActive ? "text-brand-600 dark:text-brand-400" : "text-ink-600 dark:text-ink-300"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/80 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-bold text-white">
            K
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink-900 dark:text-white">
            Konekt
          </span>
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden flex-1 justify-center px-4 lg:flex">
          <SearchBar compact />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
          >
            {theme === "dark" ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
          </button>

          {isAuthenticated ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full p-1 hover:bg-ink-100 dark:hover:bg-ink-800"
              >
                <UserAvatar user={user} size="sm" />
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl border border-ink-100 bg-white py-1.5 shadow-soft-lg dark:border-ink-800 dark:bg-ink-900">
                    <div className="border-b border-ink-100 px-4 py-2.5 dark:border-ink-800">
                      <p className="truncate text-sm font-medium text-ink-800 dark:text-ink-100">{user.name}</p>
                      <p className="truncate text-xs text-ink-400">@{user.username}</p>
                    </div>
                    {[
                      { to: "/dashboard", label: "Dashboard", icon: HiOutlineSquares2X2 },
                      { to: "/bookmarks", label: "Bookmarks", icon: HiOutlineBookmark },
                      { to: "/profile", label: "Profile" },
                      { to: "/settings", label: "Settings" },
                    ].map((item) => (
                      <button
                        key={item.to}
                        onClick={() => {
                          setMenuOpen(false);
                          navigate(item.to);
                        }}
                        className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-ink-600 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-ink-800"
                      >
                        {item.label}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                        navigate("/");
                      }}
                      className="block w-full border-t border-ink-100 px-4 py-2 text-left text-sm text-red-500 hover:bg-red-50 dark:border-ink-800 dark:hover:bg-red-950/30"
                    >
                      Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                Sign in
              </Button>
              <Button variant="primary" size="sm" onClick={() => navigate("/register")}>
                Get started
              </Button>
            </div>
          )}

          <button
            className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800 md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiXMark className="h-6 w-6" /> : <HiOutlineBars3 className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink-100 px-4 py-4 dark:border-ink-800 md:hidden">
          <SearchBar compact className="mb-4" />
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-ink-700 dark:text-ink-200"
              >
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" onClick={() => setMobileOpen(false)} className="py-1 text-sm font-medium text-ink-700 dark:text-ink-200">
                  Dashboard
                </NavLink>
                <NavLink to="/bookmarks" onClick={() => setMobileOpen(false)} className="py-1 text-sm font-medium text-ink-700 dark:text-ink-200">
                  Bookmarks
                </NavLink>
                <NavLink to="/settings" onClick={() => setMobileOpen(false)} className="py-1 text-sm font-medium text-ink-700 dark:text-ink-200">
                  Settings
                </NavLink>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate("/");
                  }}
                  className="py-1 text-left text-sm font-medium text-red-500"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => { navigate("/login"); setMobileOpen(false); }}>
                  Sign in
                </Button>
                <Button variant="primary" size="sm" className="flex-1" onClick={() => { navigate("/register"); setMobileOpen(false); }}>
                  Get started
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
