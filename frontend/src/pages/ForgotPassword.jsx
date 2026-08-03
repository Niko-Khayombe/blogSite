import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import { Input } from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email.");
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      {sent ? (
        <div className="text-center">
          <HiOutlineCheckCircle className="mx-auto h-12 w-12 text-emerald-signal" />
          <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900 dark:text-white">Check your inbox</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
            If an account exists for <span className="font-medium">{email}</span>, a reset link is on its way.
          </p>
          <Link to="/reset-password" className="mt-6 inline-block text-sm font-medium text-brand-600 hover:underline dark:text-brand-400">
            Have a reset code already? Continue →
          </Link>
        </div>
      ) : (
        <>
          <div className="text-center">
            <h1 className="font-display text-2xl font-semibold text-ink-900 dark:text-white">Reset your password</h1>
            <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
              Enter your email and we'll send you a link to reset it.
            </p>
          </div>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
            />
            <Button type="submit" className="w-full" loading={loading}>
              Send reset link
            </Button>
          </form>
        </>
      )}
      <p className="mt-6 text-center text-sm text-ink-500 dark:text-ink-400">
        <Link to="/login" className="font-medium text-brand-600 hover:underline dark:text-brand-400">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
