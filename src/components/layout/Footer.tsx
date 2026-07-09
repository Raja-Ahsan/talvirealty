import Link from "next/link";
import { SITE } from "@/lib/constants";
import { TalviLogo } from "@/components/ui/TalviLogo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-dark text-white">
      <div className="container-talvi section-padding !pb-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <TalviLogo size={20} className="text-gold" />
              <span className="font-display text-base font-bold tracking-[0.12em]">
                {SITE.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              A real estate brokerage built on trusted counsel, disciplined execution,
              and lasting relationships.
            </p>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
              Services
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/residential" className="text-white/80 hover:text-gold">
                  Residential
                </Link>
              </li>
              <li>
                <Link href="/commercial" className="text-white/80 hover:text-gold">
                  Commercial
                </Link>
              </li>
              <li>
                <Link href="/search-homes" className="text-white/80 hover:text-gold">
                  Search Homes
                </Link>
              </li>
              <li>
                <Link href="/buyers" className="text-white/80 hover:text-gold">
                  Buyers
                </Link>
              </li>
              <li>
                <Link href="/sellers" className="text-white/80 hover:text-gold">
                  Sellers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
              Company
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-white/80 hover:text-gold">
                  About
                </Link>
              </li>
              <li>
                <Link href="/agents" className="text-white/80 hover:text-gold">
                  Agents
                </Link>
              </li>
              <li>
                <Link href="/communities" className="text-white/80 hover:text-gold">
                  Communities
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/80 hover:text-gold">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-gold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-gold">
              Brokerage
            </p>
            <div className="mt-4 space-y-1 text-sm text-white/70">
              <p>{SITE.legalName}</p>
              <p>{SITE.address}</p>
              <p>
                {SITE.city}, {SITE.state} {SITE.zip}
              </p>
              <p className="pt-2">
                <a href={`tel:${SITE.phoneTel}`} className="hover:text-gold">
                  {SITE.phone}
                </a>
              </p>
              <p className="text-white/50">DRE #{SITE.dre}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold">
              Terms & Conditions
            </Link>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
