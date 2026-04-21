import Link from "next/link";
import React from "react";

export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition shadow-sm";
  const variants: Record<string, string> = {
    primary: "bg-zinc-900 text-white hover:bg-zinc-800",
    secondary: "bg-white text-zinc-900 ring-1 ring-zinc-200 hover:bg-zinc-50",
    ghost: "text-zinc-900 hover:bg-zinc-100",
  };
  const cls = `${base} ${variants[variant]}`;
  if (href) return <Link className={cls} href={href}>{children}</Link>;
  return <button className={cls} type="button">{children}</button>;
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-800">
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl bg-white shadow-soft ring-1 ring-zinc-100 ${className}`}>
      {children}
    </div>
  );
}

export function Check({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        ✓
      </span>
      <span className="text-sm text-zinc-700">{label}</span>
    </div>
  );
}

export function X({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-rose-700">
        ✕
      </span>
      <span className="text-sm text-zinc-700">{label}</span>
    </div>
  );
}
