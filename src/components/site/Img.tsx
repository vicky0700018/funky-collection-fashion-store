import { useState } from "react";
import { resolveImg } from "@/lib/images";
import { cn } from "@/lib/utils";

export function Img({ src, alt, className, priority }: { src: string | undefined; alt: string; className?: string; priority?: boolean }) {
  const url = resolveImg(src);
  const [failed, setFailed] = useState(false);
  if (!url || failed)
    return (
      <div role="img" aria-label={alt} className={cn("flex items-center justify-center bg-charcoal text-ink-foreground", className)}>
        <span className="font-display text-xl tracking-widest opacity-70">FUNKY</span>
      </div>
    );
  return (
    <img
      src={url}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
