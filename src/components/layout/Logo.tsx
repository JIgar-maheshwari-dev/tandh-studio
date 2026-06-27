import Image from "next/image";
import Link from "next/link";
import brand from "@/content/brand.json";

/**
 * Brand mark. Set `media.logoUrl` in src/content/brand.json to a
 * Cloudinary (or any) URL to use your real logo — header, footer, and
 * everywhere else this component is used will pick it up automatically.
 * Leave it blank and it falls back to the bundled placeholder at
 * /public/logo/logo.svg. The favicon at src/app/favicon.ico is
 * separate and needs to be regenerated on its own from the same mark.
 */
export function Logo({ size = 36 }: { size?: number }) {
  const logoSrc = brand.media?.logoUrl || "/logo/logo.svg";

  return (
    <Link href="/" className="flex items-center gap-2 tap-target" aria-label={`${brand.siteName} home`}>
      <Image
        src={logoSrc}
        alt={`${brand.siteName} logo`}
        width={size}
        height={size}
        className="rounded-sm"
        priority
      />
      <span className="font-serif text-xl tracking-wide text-ink lowercase">{brand.siteName}</span>
    </Link>
  );
}
