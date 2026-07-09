"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { IDX } from "@/lib/constants";

interface PropertySearchBarProps {
  variant?: "hero" | "inline" | "sticky";
  className?: string;
}

export function PropertySearchBar({
  variant = "inline",
  className,
}: PropertySearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("city", query);
    if (minPrice) params.set("lp", minPrice);
    if (maxPrice) params.set("hp", maxPrice);
    if (beds) params.set("bd", beds);
    const qs = params.toString();
    window.open(
      `${IDX.advancedSearch}${qs ? `?${qs}` : ""}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSearch}
      className={cn(
        "rounded-2xl p-2 shadow-2xl",
        isHero ? "glass-dark" : "glass border border-border shadow-soft",
        className
      )}
    >
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <MapPin
            className={cn(
              "absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2",
              isHero ? "text-gold" : "text-muted"
            )}
          />
          <input
            type="text"
            placeholder="City, neighborhood, or ZIP"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={cn(
              "h-12 w-full rounded-xl pl-11 pr-4 text-sm outline-none transition-colors focus:ring-2 focus:ring-gold/50",
              isHero
                ? "bg-white/10 text-white placeholder:text-white/40"
                : "bg-white text-navy placeholder:text-muted"
            )}
          />
        </div>

        <select
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          aria-label="Minimum price"
          className={cn(
            "h-12 rounded-xl px-4 text-sm outline-none lg:w-36",
            isHero
              ? "bg-white/10 text-white"
              : "border border-border bg-white text-navy"
          )}
        >
          <option value="">Min Price</option>
          <option value="500000">$500K</option>
          <option value="750000">$750K</option>
          <option value="1000000">$1M</option>
          <option value="1500000">$1.5M</option>
          <option value="2000000">$2M+</option>
        </select>

        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          aria-label="Maximum price"
          className={cn(
            "h-12 rounded-xl px-4 text-sm outline-none lg:w-36",
            isHero
              ? "bg-white/10 text-white"
              : "border border-border bg-white text-navy"
          )}
        >
          <option value="">Max Price</option>
          <option value="750000">$750K</option>
          <option value="1000000">$1M</option>
          <option value="1500000">$1.5M</option>
          <option value="2500000">$2.5M</option>
          <option value="5000000">$5M+</option>
        </select>

        <select
          value={beds}
          onChange={(e) => setBeds(e.target.value)}
          aria-label="Bedrooms"
          className={cn(
            "h-12 rounded-xl px-4 text-sm outline-none lg:w-28",
            isHero
              ? "bg-white/10 text-white"
              : "border border-border bg-white text-navy"
          )}
        >
          <option value="">Beds</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>

        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gold px-8 text-sm font-semibold text-white transition-colors hover:bg-gold-light lg:shrink-0"
        >
          <Search className="h-4 w-4" />
          Search
        </button>
      </div>

      <div className="mt-2 flex flex-wrap gap-3 px-2 pb-1">
        <button
          type="button"
          onClick={() => router.push("/search-homes")}
          className={cn(
            "text-xs transition-colors hover:text-gold",
            isHero ? "text-white/50" : "text-muted"
          )}
        >
          Advanced Search
        </button>
        <button
          type="button"
          onClick={() => window.open(IDX.mapSearch, "_blank")}
          className={cn(
            "text-xs transition-colors hover:text-gold",
            isHero ? "text-white/50" : "text-muted"
          )}
        >
          Map Search
        </button>
      </div>
    </form>
  );
}
