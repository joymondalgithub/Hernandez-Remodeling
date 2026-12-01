"use client";

import { useState } from "react";
import { SITE_INFO } from "@/data/siteData";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = variant === "dark";

  if (imgFailed) {
    return (
      <span
        className={`inline-flex items-center font-heading text-sm font-extrabold tracking-tight ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {SITE_INFO.shortName}
      </span>
    );
  }

  const sizeClass = compact
    ? "h-11 w-11"
    : isDark
      ? "h-14 w-14"
      : "h-11 w-11 sm:h-[52px] sm:w-[52px]";

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${sizeClass}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SITE_INFO.logoUrl}
        alt={SITE_INFO.shortName}
        width={990}
        height={978}
        loading="eager"
        decoding="async"
        onError={() => setImgFailed(true)}
        className="h-full w-full scale-[1.04] rounded-full object-cover object-center"
      />
    </div>
  );
}
