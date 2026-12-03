import fs from "node:fs";
import path from "node:path";

export interface HeroFramesManifest {
  desktopFrames: string[];
  mobileFrames: string[];
  posterImage: string | null;
  hasRealFrames: boolean;
}

const naturalSort = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function listWebpFiles(dir: string, urlPrefix: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.toLowerCase().endsWith(".webp") &&
        entry.name.toLowerCase() !== "poster.webp"
    )
    .map((entry) => entry.name)
    .sort(naturalSort)
    .map((name) => `${urlPrefix}/${name}`);
}

/**
 * Discovers WebP sequence frames from /public/frames/hero/ (desktop) and
 * /public/frames/hero/mobile/ (lighter mobile set). Returns empty arrays when
 * frames have not been added yet so the Hero renders its placeholder mode.
 */
export function getHeroFrames(): HeroFramesManifest {
  const heroDir = path.join(process.cwd(), "public", "frames", "hero");
  const mobileDir = path.join(heroDir, "mobile");

  const desktopFrames = listWebpFiles(heroDir, "/frames/hero");
  const mobileFrames = listWebpFiles(mobileDir, "/frames/hero/mobile");
  const posterPath = path.join(heroDir, "poster.webp");
  const posterImage = fs.existsSync(posterPath)
    ? "/frames/hero/poster.webp"
    : null;

  return {
    desktopFrames,
    mobileFrames,
    posterImage,
    hasRealFrames: desktopFrames.length > 0,
  };
}
