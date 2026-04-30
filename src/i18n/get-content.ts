import type { Locale } from "./config";
import type { LocaleContent } from "./types";

const cache = new Map<Locale, LocaleContent>();

export async function getContent(locale: Locale): Promise<LocaleContent> {
  const cached = cache.get(locale);
  if (cached) return cached;

  let content: LocaleContent;
  switch (locale) {
    case "es-AR":
      content = (await import("@/lib/content/es-AR")).default;
      break;
    case "en":
      content = (await import("@/lib/content/en")).default;
      break;
    default: {
      const _exhaustive: never = locale;
      throw new Error(`Unknown locale: ${_exhaustive}`);
    }
  }

  cache.set(locale, content);
  return content;
}
