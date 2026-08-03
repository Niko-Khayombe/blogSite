import { initials } from "../../utils/format";

const sizeMap = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-24 w-24 text-2xl",
};

export default function UserAvatar({ user, size = "md", className = "", ring = false }) {
  if (!user) return null;
  return user.avatar ? (
    <img
      src={user.avatar}
      alt={user.name}
      className={`shrink-0 rounded-full object-cover ${sizeMap[size]} ${ring ? "ring-2 ring-white dark:ring-ink-900" : ""} ${className}`}
    />
  ) : (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-300 ${sizeMap[size]} ${className}`}
    >
      {initials(user.name)}
    </div>
  );
}
