import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <span className="font-display text-7xl font-bold text-brand-600 dark:text-brand-400">404</span>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900 dark:text-white">This page got unpublished</h1>
      <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
        The article or page you're looking for doesn't exist, or may have been moved.
      </p>
      <Button as={Link} to="/" className="mt-6">
        Back to home
      </Button>
    </div>
  );
}
