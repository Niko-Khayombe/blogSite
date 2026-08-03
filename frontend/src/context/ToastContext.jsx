import { createContext, useCallback, useContext, useState } from "react";
import { HiCheckCircle, HiXCircle, HiInformationCircle } from "react-icons/hi2";

const ToastContext = createContext(null);

const icons = {
  success: HiCheckCircle,
  error: HiXCircle,
  info: HiInformationCircle,
};

const accents = {
  success: "border-emerald-signal/30 text-emerald-signal",
  error: "border-red-400/30 text-red-500",
  info: "border-brand-400/30 text-brand-600 dark:text-brand-400",
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "info") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  const dismiss = (id) => setToasts((t) => t.filter((toast) => toast.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2">
        {toasts.map((toast) => {
          const Icon = icons[toast.type];
          return (
            <div
              key={toast.id}
              role="status"
              className={`flex items-start gap-2.5 rounded-xl border bg-white/95 px-4 py-3 shadow-soft-lg backdrop-blur dark:bg-ink-800/95 ${accents[toast.type]} animate-[toast-in_0.2s_ease-out]`}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm text-ink-700 dark:text-ink-100">{toast.message}</p>
              <button
                onClick={() => dismiss(toast.id)}
                className="ml-auto text-ink-400 hover:text-ink-600 dark:hover:text-ink-200"
                aria-label="Dismiss notification"
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
