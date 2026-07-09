import Link from "next/link";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { TalviLogo } from "@/components/ui/TalviLogo";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 glass">
      <div className="container-talvi flex h-16 items-center justify-between px-5 md:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name} — home`}>
          <TalviLogo size={24} />
          <span className="font-display text-lg font-bold tracking-[0.12em] text-navy">
            {SITE.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/home-value"
            className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-navy transition-colors hover:border-gold hover:text-gold"
          >
            Home Value
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-navy px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-navy-light"
          >
            Contact Talvi
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
