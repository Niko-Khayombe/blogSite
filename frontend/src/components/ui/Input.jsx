import { forwardRef, useState } from "react";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";

export const Input = forwardRef(function Input(
  { label, error, hint, type = "text", className = "", id, ...props },
  ref
) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={isPassword ? (show ? "text" : "password") : type}
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink-800 placeholder:text-ink-400 transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:bg-ink-900 dark:text-ink-100 ${
            error ? "border-red-400" : "border-ink-200 dark:border-ink-700"
          } ${isPassword ? "pr-10" : ""} ${className}`}
          aria-invalid={!!error}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 dark:hover:text-ink-200"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <HiOutlineEyeSlash className="h-5 w-5" /> : <HiOutlineEye className="h-5 w-5" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-400">{hint}</p>}
    </div>
  );
});

export const TextArea = forwardRef(function TextArea(
  { label, error, hint, className = "", id, ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-ink-700 dark:text-ink-200">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink-800 placeholder:text-ink-400 transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:bg-ink-900 dark:text-ink-100 ${
          error ? "border-red-400" : "border-ink-200 dark:border-ink-700"
        } ${className}`}
        aria-invalid={!!error}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-400">{hint}</p>}
    </div>
  );
});
