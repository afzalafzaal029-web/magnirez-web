export const siteConfig = {
  name: "Magnirez",
  version: "1.1.0",
  tagline: "Native FFmpeg upscaling to 4K and 8K.",
  platform: "Windows x64",
  releaseChannel: "portable",
  siteUrl: "https://magnirez.vercel.app", // deploy ke baad exact domain check karein
  portfolioUrl: "https://portfolioafzaal.vercel.app",

  downloadUrl:
    "https://github.com/afzalafzaal029-web/magnirez/releases/download/v1.1.0/magnirez_win64.7z",
  repoUrl: "https://github.com/afzalafzaal029-web/magnirez",
  releasesUrl: "https://github.com/afzalafzaal029-web/magnirez/releases",

  archiveName: "magnirez_win64.7z",
  exeName: "video_upscaler.exe",
  archiveBytes: 45_050_126,
  exeBytes: 3_402_453,
  archiveUncompressedBytes: 205_085_397,
  archiveFileCount: 8,
  archiveSha256:
    "DDEDCE16C01E6650638CA30706CF84DA2583D7AE7CBF900E0B2BB95D2431DA3E",
  exeSha256:
    "09829977C6E2C9A34A35B542052D549551337F6F94748D020A56F6AFD1D5D948",
} as const;

/** Normalized production origin without a trailing slash. */
export const siteUrl = siteConfig.siteUrl.replace(/\/+$/, "");

/** Build an absolute URL for canonical, OpenGraph, sitemap, and robots use. */
export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalizedPath}`;
}

/** True while the checked-in GitHub placeholders have not been replaced. */
export const isPlaceholderConfig =
  siteConfig.downloadUrl.includes("YOUR_GITHUB_USER") ||
  siteConfig.repoUrl.includes("YOUR_GITHUB_USER");

/**
 * Only allow absolute http(s) URLs into rendered href attributes.
 * Returns null for malformed, relative, or non-web URLs.
 */
export function safeExternalUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

/** Resolve a validated external URL, falling back to an internal path. */
export function externalUrlOr(value: string, fallback = "/download"): string {
  return safeExternalUrl(value) ?? fallback;
}

export const downloadUrl = externalUrlOr(siteConfig.downloadUrl);
export const repoUrl = externalUrlOr(siteConfig.repoUrl, "/");
export const releasesUrl = externalUrlOr(siteConfig.releasesUrl, "/download");
export const portfolioUrl =
  safeExternalUrl(siteConfig.portfolioUrl) ?? "https://portfolioafzaal.vercel.app";
