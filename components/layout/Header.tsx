import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/data";
import MobileNav from "./MobileNav";
import ActiveNavLink from "./ActiveNavLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-deep shadow-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Green Valley home">
          <Image
            src="/logo.svg"
            alt="Green Valley Wholesale Supermarket"
            width={32}
            height={32}
          />
          <span className="text-base font-bold leading-tight text-text-on-dark">
            Green Valley
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => (
            <ActiveNavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
