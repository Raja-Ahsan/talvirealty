"use client";

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";

export function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-white/95 p-3 shadow-2xl backdrop-blur-lg md:hidden">
      <div className="flex gap-2">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy py-3 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        <Link
          href="/contact"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold py-3 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          Contact
        </Link>
      </div>
    </div>
  );
}
