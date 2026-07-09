"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: string;
}

export function SafeImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority,
  fallback = "/images/hero/luxury-home.jpg",
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (fill) {
    return (
      <div className="relative h-full w-full">
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200" aria-hidden />
        )}
        <Image
          src={imgSrc}
          alt={alt}
          fill
          className={cn(className, "transition-opacity duration-300", !loaded && "opacity-0")}
          sizes={sizes}
          priority={priority}
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (!errored && imgSrc !== fallback) {
              setErrored(true);
              setImgSrc(fallback);
              setLoaded(false);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden" style={{ width, height }}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gray-200"
          style={{ width, height }}
          aria-hidden
        />
      )}
      <Image
        src={imgSrc}
        alt={alt}
        width={width}
        height={height}
        className={cn(className, "transition-opacity duration-300", !loaded && "opacity-0")}
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!errored && imgSrc !== fallback) {
            setErrored(true);
            setImgSrc(fallback);
            setLoaded(false);
          }
        }}
      />
    </div>
  );
}
