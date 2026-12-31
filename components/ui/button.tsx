import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes } from "react";
export function Button({ className, variant = "primary", ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return <a className={cn("inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400",
    variant === "primary" && "bg-emerald-400 text-zinc-950 hover:bg-emerald-300",
    variant === "secondary" && "border border-zinc-700 text-zinc-100 hover:border-zinc-500 hover:bg-zinc-900",
    variant === "ghost" && "text-zinc-300 hover:text-white", className)} {...props} />;
}
