import { existsSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { projects, type Project } from "@/data/projects";

/** True when a file exists inside /public (path like "/cv/file.pdf"). */
export function publicFileExists(publicPath: string) {
  const clean = publicPath.replace(/^\/+/, "");
  return existsSync(path.join(process.cwd(), "public", clean));
}

/** Returns the CV URL only if the PDF has actually been added. */
export function getCvHref(): string | null {
  return publicFileExists(siteConfig.cv.path) ? siteConfig.cv.path : null;
}

/**
 * Projects with screenshot paths cleared when the files are not present yet.
 * Mobile `screens` are only used when ALL of them exist, so a phone never shows a broken image.
 */
export function getProjects(): Project[] {
  return projects.map((p) => {
    const screens = p.screens && p.screens.length > 0 && p.screens.every(publicFileExists) ? p.screens : undefined;
    return {
      ...p,
      image: p.image && publicFileExists(p.image) ? p.image : undefined,
      screens,
    };
  });
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
