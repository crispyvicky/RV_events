import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";

const MONOGRAM = "/brand/rv-monogram-metal.png";

function Mark({ size }) {
  // Dark brand disc hides cut edges so the metal mark reads as a designed badge.
  const pad = Math.round(size * 0.14);
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[color-mix(in_oklab,var(--color-silver)_35%,transparent)] bg-[#0B0D0F] shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
      style={{ width: size, height: size, padding: pad }}
    >
      <Image
        src={MONOGRAM}
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-contain"
        priority
        unoptimized
      />
    </span>
  );
}

export default function SiteLogo({
  href = "/",
  size = "md",
  showWordmark = true,
  className = "",
}) {
  const dims =
    size === "lg"
      ? { mark: 56, text: "text-2xl md:text-3xl" }
      : size === "sm"
        ? { mark: 34, text: "text-base md:text-lg" }
        : size === "hero"
          ? { mark: 72, text: "text-4xl md:text-6xl lg:text-7xl" }
          : { mark: 44, text: "text-xl md:text-2xl" };

  const inner = (
    <span className={`inline-flex items-center gap-3 md:gap-4 ${className}`}>
      <Mark size={dims.mark} />
      {showWordmark ? (
        <span
          className={`font-display tracking-[0.18em] text-[var(--color-fog)] ${dims.text}`}
        >
          {SITE.name}
        </span>
      ) : null}
    </span>
  );

  if (!href) return inner;

  return (
    <Link
      href={href}
      className="inline-flex"
      data-cursor="Home"
      aria-label={SITE.name}
    >
      {inner}
    </Link>
  );
}
