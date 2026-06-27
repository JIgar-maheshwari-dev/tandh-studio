// Server-only. Hero/category-cover media resolution, in priority order:
//   1. A Cloudinary (or any) URL set in src/content/brand.json's
//      "media" block — the recommended approach going forward.
//   2. A locally-dropped file using the old filename convention in
//      public/hero/ or public/category-covers/ — kept for backward
//      compatibility, no URL needed for a quick local test.
//   3. Built-in generative fallback (handled by the calling component)
//      if neither of the above is set, so nothing ever looks broken.
import fs from "fs";
import path from "path";
import brand from "@/content/brand.json";

const HERO_DIR = path.join(process.cwd(), "public", "hero");
const COVERS_DIR = path.join(process.cwd(), "public", "category-covers");

const VIDEO_EXTENSIONS = [".mp4", ".webm"];
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

function findFile(dir: string, baseName: string, extensions: string[]): string | null {
  if (!fs.existsSync(dir)) return null;
  for (const ext of extensions) {
    if (fs.existsSync(path.join(dir, `${baseName}${ext}`))) {
      return `${baseName}${ext}`;
    }
  }
  return null;
}

export type HeroMedia = { type: "video"; src: string } | { type: "image"; src: string } | null;

/**
 * Priority: configured video URL > configured image URL > local
 * `hero-video.*` file > local `hero-image.*` file > null (generative
 * pattern fallback, handled by the Hero component itself).
 */
export function getHeroMedia(): HeroMedia {
  const media = brand.media;

  if (media?.heroVideoUrl) return { type: "video", src: media.heroVideoUrl };
  if (media?.heroImageUrl) return { type: "image", src: media.heroImageUrl };

  const video = findFile(HERO_DIR, "hero-video", VIDEO_EXTENSIONS);
  if (video) return { type: "video", src: `/hero/${video}` };

  const image = findFile(HERO_DIR, "hero-image", IMAGE_EXTENSIONS);
  if (image) return { type: "image", src: `/hero/${image}` };

  return null;
}

/**
 * Category teaser background photo, looked up by category slug (the
 * same slug used in your public/products/<slug>/ folder names, e.g.
 * "fabric" or "shirts"). Checks brand.json's media.categoryCovers map
 * first, then falls back to a locally-dropped
 * category-covers/<slug>.{jpg,jpeg,png,webp} file, then to the
 * woven-pattern background if neither is set.
 */
export function getCategoryCover(categorySlug: string): string | null {
  const covers = brand.media?.categoryCovers as Record<string, string> | undefined;
  const configured = covers?.[categorySlug];
  if (configured) return configured;

  const image = findFile(COVERS_DIR, categorySlug, IMAGE_EXTENSIONS);
  return image ? `/category-covers/${image}` : null;
}
