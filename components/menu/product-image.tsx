"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils/cn";

type ProductImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  fallbackLabel?: string;
  variantKey?: string;
  children?: React.ReactNode;
};

function getPlaceholderVariantSrc(src: string, variantKey = "") {
  if (!src.endsWith("/assets/images/product-placeholder.svg")) {
    return src;
  }

  const key = variantKey.toLowerCase();

  if (key.includes("drink") || key.includes("cola") || key.includes("juice")) {
    return "/assets/images/product-placeholder-drinks.svg";
  }

  if (key.includes("side") || key.includes("fries") || key.includes("rice")) {
    return "/assets/images/product-placeholder-sides.svg";
  }

  if (key.includes("combo") || key.includes("dessert") || key.includes("sweet")) {
    return "/assets/images/product-placeholder-combo.svg";
  }

  if (
    key.includes("plate") ||
    key.includes("meal") ||
    key.includes("grill") ||
    key.includes("chicken") ||
    key.includes("protein") ||
    key.includes("steak")
  ) {
    return "/assets/images/product-placeholder-meals.svg";
  }

  return "/assets/images/product-placeholder-burger.svg";
}

export function ProductImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "100vw",
  fallbackLabel = "No image",
  variantKey,
  children,
}: ProductImageProps) {
  const [imageUnavailable, setImageUnavailable] = React.useState(false);
  const resolvedSrc = getPlaceholderVariantSrc(src, variantKey ?? alt);

  React.useEffect(() => {
    setImageUnavailable(false);
  }, [resolvedSrc]);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-surface-muted",
        className
      )}
    >
      {imageUnavailable ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-text-muted">
          <ImageIcon className="h-7 w-7" />
          {fallbackLabel ? <span className="text-caption">{fallbackLabel}</span> : null}
        </div>
      ) : (
        <Image
          src={resolvedSrc}
          alt={alt}
          fill
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
          onError={() => setImageUnavailable(true)}
        />
      )}

      {children}
    </div>
  );
}
