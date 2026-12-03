import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";

const LOCKUP = "/brand/rv-logo.png";
const MONOGRAM = "/brand/rv-monogram-metal.png";

function Mark({ size }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <Image
        src={MONOGRAM}
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
        priority
        unoptimized
      />
    </span>
  );
}

function Lockup({ height, className = "" }) {
  // Transparent trimmed lockup is ~480×367
  const width = Math.round(height * (480 / 367));
  return (
    <Image
      src={LOCKUP}
      alt={SITE.name}
      width={width}
      height={height}
      className={`h-auto w-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)] ${className}`}
      style={{ height }}
      priority
      unoptimized
    />
  );
}

export default function SiteLogo({
  href = "/",
  size = "md",
  showWordmark = true,
  variant = "mark",
  className = "",
}) {
  const dims =
    size === "lg"
      ? { mark: 52, lockup: 72, text: "text-2xl md:text-3xl" }
      : size === "sm"
        ? { mark: 30, lockup: 44, text: "text-base md:text-lg" }
        : size === "hero"
          ? { mark: 68, lockup: 120, text: "text-4xl md:text-6xl lg:text-7xl" }
          : { mark: 36, lockup: 56, text: "text-xl md:text-2xl" };

  const useLockup = variant === "lockup" || size === "hero";

  const inner = useLockup ? (
    <span className={`inline-flex items-center ${className}`}>
      <Lockup height={dims.lockup} />
    </span>
  ) : (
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
