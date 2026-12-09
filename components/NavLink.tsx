"use client";

import { Link, usePathname } from "@/i18n/navigation";

export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-lg px-3 py-2 ${active ? "bg-accent/15 text-accent" : "text-ink hover:bg-surface"}`}
    >
      {children}
    </Link>
  );
}
