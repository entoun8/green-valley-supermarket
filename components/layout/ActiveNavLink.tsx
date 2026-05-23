"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface ActiveNavLinkProps {
  href: string;
  label: string;
}

export default function ActiveNavLink({ href, label }: ActiveNavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-white/15 text-text-on-dark"
          : "text-text-on-dark-soft hover:bg-white/10 hover:text-text-on-dark"
      )}
    >
      {label}
    </Link>
  );
}
