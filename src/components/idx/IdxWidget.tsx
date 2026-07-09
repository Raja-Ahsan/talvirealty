"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bed, Bath, Maximize, ArrowRight } from "lucide-react";
import { IDX, FEATURED_LISTINGS } from "@/lib/constants";
import { SafeImage } from "@/components/ui/SafeImage";

interface IdxWidgetProps {
  widget?: "featuredproperties" | "slideshow" | "map";
  className?: string;
  showFallback?: boolean;
}

export function IdxWidget({
  widget = "featuredproperties",
  className = "",
  showFallback = true,
}: IdxWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [idxLoaded, setIdxLoaded] = useState(false);
  const [idxFailed, setIdxFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // IDX Broker requires this specific ID for featured properties
    if (widget === "featuredproperties") {
      container.id = "idxfeaturedproperties";
    } else {
      container.id = `idx-${widget}`;
    }

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = `${IDX.baseUrl}/idx/widgets/${widget}`;
    script.charset = "UTF-8";
    script.async = true;

    script.onload = () => {
      setTimeout(() => {
        const hasContent =
          container.children.length > 1 ||
          container.innerHTML.length > 200;
        if (hasContent) setIdxLoaded(true);
        else if (showFallback) setIdxFailed(true);
      }, 3000);
    };

    script.onerror = () => setIdxFailed(true);

    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [widget, showFallback]);

  const showPlaceholder = !idxLoaded && (idxFailed || showFallback);

  return (
    <div className="relative min-h-[320px]">
      <div
        ref={containerRef}
        className={`idx-widget-container rounded-2xl ${className} ${showPlaceholder ? "sr-only h-0 overflow-hidden" : "min-h-[320px]"}`}
        aria-label="MLS property listings"
        aria-hidden={showPlaceholder}
      />
      {showPlaceholder && <FeaturedListingsFallback />}
    </div>
  );
}

function FeaturedListingsFallback() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {FEATURED_LISTINGS.map((listing) => (
        <Link
          key={listing.id}
          href="/search-homes"
          className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <SafeImage
              src={listing.image}
              alt={listing.address}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute left-3 top-3 rounded-lg bg-gold px-3 py-1 text-xs font-bold text-white">
              Featured
            </div>
          </div>
          <div className="p-5">
            <p className="font-display text-xl font-bold text-gold">{listing.price}</p>
            <p className="mt-1 text-sm font-medium text-navy">{listing.address}</p>
            <div className="mt-3 flex gap-4 text-xs text-muted">
              <span className="flex items-center gap-1">
                <Bed className="h-3.5 w-3.5" /> {listing.beds} Beds
              </span>
              <span className="flex items-center gap-1">
                <Bath className="h-3.5 w-3.5" /> {listing.baths} Baths
              </span>
              <span className="flex items-center gap-1">
                <Maximize className="h-3.5 w-3.5" /> {listing.sqft} sqft
              </span>
            </div>
          </div>
        </Link>
      ))}
      <div className="col-span-full text-center">
        <Link
          href="/search-homes"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-dark"
        >
          Browse all MLS listings <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export function WidgetTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    type TrackerFn = ((...args: unknown[]) => void) & { q?: unknown[][]; ds?: number };

    const w = window as Window & {
      WidgetTrackerObject?: string;
      widgetTracker?: TrackerFn;
    };

    if (w.widgetTracker && !w.widgetTracker.q) return;

    const g = "widgetTracker";
    w.WidgetTrackerObject = g;
    const tracker: TrackerFn = (...args: unknown[]) => {
      tracker.q = tracker.q || [];
      tracker.q.push(args);
    };
    tracker.ds = Date.now();
    w.widgetTracker = tracker;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://widgetbe.com/agent";
    document.head.appendChild(script);

    script.onload = () => {
      w.widgetTracker?.("create", IDX.widgetTrackerId);
      w.widgetTracker?.("send", "pageview");
    };

    return () => {
      script.remove();
    };
  }, []);

  return null;
}
