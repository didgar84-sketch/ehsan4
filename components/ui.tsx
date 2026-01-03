import * as React from "react";
import { cn } from "@/components/utils";

export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)} {...props} />
  );
}

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-3 py-1 text-sm text-slate-700 shadow-luxe2 backdrop-blur",
        className
      )}
      {...props}
    />
  );
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass rounded-xl3 shadow-luxe", className)} {...props} />;
}

export function Button({
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:ring-offset-2 focus:ring-offset-white active:scale-[.99]";
  const styles =
    variant === "primary"
      ? "bg-slate-900 text-white shadow-luxe2 hover:shadow-luxe hover:-translate-y-[1px]"
      : "bg-white/60 text-slate-900 hover:bg-white/80 border border-slate-900/10";
  return <button className={cn(base, styles, className)} {...props} />;
}

export function A({
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn("underline decoration-sky-400/60 underline-offset-4 hover:decoration-sky-400", className)}
      {...props}
    />
  );
}
