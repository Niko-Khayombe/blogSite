import { Link } from "react-router-dom";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FaXTwitter, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { useState } from "react";
import { useToast } from "../../context/ToastContext";
import Button from "../ui/Button";

const columns = [
  {
    title: "Explore",
    links: [
      { to: "/blogs", label: "All articles" },
      { to: "/categories", label: "Categories" },
      { to: "/blogs?sort=trending", label: "Trending" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/login", label: "Sign in" },
      { to: "/register", label: "Create account" },
      { to: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/", label: "About" },
      { to: "/", label: "Guidelines" },
      { to: "/", label: "Privacy" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const onSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      showToast("Enter a valid email to subscribe.", "error");
      return;
    }
    showToast("You're subscribed. Watch your inbox on Fridays.", "success");
    setEmail("");
  };

  return (
    <footer className="border-t border-ink-100 bg-ink-50/50 dark:border-ink-800 dark:bg-ink-900/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 font-display text-lg font-bold text-white">
                K
              </span>
              <span className="font-display text-xl font-semibold text-ink-900 dark:text-white">Konekt</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-500 dark:text-ink-400">
              A quieter corner of the internet for writing that's still being thought through.
            </p>
            <div className="mt-4 flex gap-3">
              {[FaXTwitter, FaGithub, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition hover:border-brand-400 hover:text-brand-600 dark:border-ink-700 dark:text-ink-400 dark:hover:text-brand-400"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-ink-800 dark:text-ink-100">{col.title}</h4>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-ink-500 hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-2">
            <h4 className="text-sm font-semibold text-ink-800 dark:text-ink-100">Sunday notes</h4>
            <p className="mt-3 text-sm text-ink-500 dark:text-ink-400">One email, once a week, no more than five links.</p>
            <form onSubmit={onSubscribe} className="mt-3 flex gap-2">
              <div className="relative flex-1">
                <HiOutlineEnvelope className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email address"
                  className="w-full rounded-lg border border-ink-200 bg-white py-2 pl-9 pr-3 text-sm dark:border-ink-700 dark:bg-ink-900 dark:text-ink-100"
                />
              </div>
              <Button type="submit" size="sm">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink-100 pt-6 text-xs text-ink-400 dark:border-ink-800 sm:flex-row">
          <p>© {new Date().getFullYear()} Konekt. All rights reserved.</p>
          <p>Built with React, React Router &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
