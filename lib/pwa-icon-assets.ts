import type { AppSettings } from "@/lib/app-settings";

export const fallbackIcons = {
  favicon: "/icons/pix-keno-favicon-32.png",
  icon192: "/icons/pix-keno-icon-192.png",
  icon512: "/icons/pix-keno-icon-512.png",
};

export const splashLogoUrl = "/pwa/pix-keno-splash-logo.png";
export const appleTouchIcon = { url: "/apple-touch-icon.png", sizes: "180x180" };

const publicStorage = "https://myivwdbnpbuooncehwds.supabase.co/storage/v1/object/public/app-assets";
const previousIcons = {
  favicon: `${publicStorage}/favicon/1783112821394-4ff92ada-5f6c-49a0-8d20-b12f61b3a03e-favicon_pixkeno_32x32.png`,
  icon192: `${publicStorage}/icon192/1783112825930-78190fd5-82e0-4c3a-a392-b4b12a5ba04e-192.png`,
  icon512: `${publicStorage}/icon512/1783112829548-a988d7eb-fe6c-41aa-bde2-7f0c046b057a-512.png`,
};

type PwaIconSettings = Partial<Pick<AppSettings, "faviconUrl" | "icon192Url" | "icon512Url">>;

function currentIcon(configured: string | undefined, previous: string, fallback: string, placeholder?: string) {
  return configured && configured !== previous && configured !== placeholder ? configured : fallback;
}

export function getPwaIcons(settings: PwaIconSettings) {
  // Keep the stored values available to the panel and honor any later asset upload.
  return {
    favicon: currentIcon(settings.faviconUrl, previousIcons.favicon, fallbackIcons.favicon),
    icon192: currentIcon(settings.icon192Url, previousIcons.icon192, fallbackIcons.icon192, "/icons/icon-192.svg"),
    icon512: currentIcon(settings.icon512Url, previousIcons.icon512, fallbackIcons.icon512, "/icons/icon-512.svg"),
  };
}
