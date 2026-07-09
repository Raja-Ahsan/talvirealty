"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-white/95 backdrop-blur-lg">
          <nav className="flex flex-col gap-1 p-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-lg font-medium text-navy hover:bg-gray-50"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/home-value"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-lg bg-gold px-4 py-3 text-center font-medium text-white"
            >
              Get Home Value
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
