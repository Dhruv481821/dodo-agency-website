import Image from "next/image";
import type { ProjectImage } from "@/config/projects";

/** CSS-built device frames around REAL screenshots. No rendered mockup images are used. */
export function DeviceFrame({
  image,
  variant = "browser",
  priority = false,
  sizes,
  className = "",
}: {
  image: ProjectImage;
  variant?: "browser" | "laptop";
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  const screen = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      priority={priority}
      sizes={sizes}
      className="block h-auto w-full"
    />
  );

  if (variant === "laptop") {
    return (
      <div className={className}>
        <div className="rounded-[1.1rem] border border-[#1b2440] bg-navy p-[0.55rem] shadow-[0_30px_60px_-24px_rgb(10_17_36/0.55)] sm:p-3">
          <div aria-hidden="true" className="mx-auto mb-1.5 h-1 w-1 rounded-full bg-white/30 sm:mb-2" />
          <div className="overflow-hidden rounded-[0.5rem] bg-white">{screen}</div>
        </div>
        <div aria-hidden="true" className="mx-auto -mt-px h-2.5 w-[112%] -translate-x-[5.4%] rounded-b-[1.2rem] bg-gradient-to-b from-[#d5ddef] to-[#aeb9d3] shadow-[0_14px_24px_-12px_rgb(10_17_36/0.4)] sm:h-3" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden rounded-[1.1rem] border border-line-strong bg-white shadow-[0_24px_48px_-24px_rgb(10_17_36/0.35)] ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line bg-tint px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ced8ee]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ced8ee]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ced8ee]" />
      </div>
      {screen}
    </div>
  );
}
