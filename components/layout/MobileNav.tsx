"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          aria-label="Open navigation menu"
          className="flex items-center justify-center rounded-md p-2 text-text-on-dark hover:bg-white/10 transition-colors md:hidden"
        >
          <Menu className="size-6" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed inset-y-0 left-0 z-50 w-72 bg-deep shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left duration-300"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">Navigation Menu</Dialog.Title>
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <span className="text-lg font-semibold text-text-on-dark">Menu</span>
            <Dialog.Close asChild>
              <button
                aria-label="Close navigation menu"
                className="flex items-center justify-center rounded-md p-1 text-text-on-dark-soft hover:text-text-on-dark transition-colors"
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
          </div>
          <nav className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-4 py-3 text-base font-medium transition-colors",
                  pathname === link.href
                    ? "bg-white/15 text-text-on-dark"
                    : "text-text-on-dark-soft hover:bg-white/10 hover:text-text-on-dark"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
