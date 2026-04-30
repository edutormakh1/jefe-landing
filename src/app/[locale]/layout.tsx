import type { Metadata, Viewport } from "next";
import {
  type Locale,
  locales,
  localeSiteConfig,
  SITE_URL,
  SITE_NAME,
  defaultLocale,
} from "@/i18n/config";
import { Outfit, Inter_Tight, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "../globals.css";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

function resolveLocale(value: string): Locale {
  return (locales as readonly string[]).includes(value) ? (value as Locale) : defaultLocale;
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const site = localeSiteConfig[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: site.title,
    description: site.description,
    keywords: [...site.keywords],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    openGraph: {
      type: "website",
      locale: site.ogLocale,
      url: SITE_URL,
      siteName: SITE_NAME,
      title: site.title.default,
      description: site.ogDescription,
      images: [
        {
          url: "/og/default.png",
          width: 1200,
          height: 630,
          alt: site.title.default,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.title.default,
      description: site.ogDescription,
      images: ["/og/default.png"],
    },
    icons: { icon: [{ url: "/favicon.ico" }] },
    robots: { index: true, follow: true },
    alternates: {
      canonical: locale === "es-AR" ? SITE_URL : `${SITE_URL}/${locale}`,
      languages: Object.fromEntries(
        locales.map((l) => [
          localeSiteConfig[l].lang,
          l === "es-AR" ? SITE_URL : `${SITE_URL}/${l}`,
        ])
      ),
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#1F1F1F" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: Props) {
  const locale = resolveLocale((await params).locale);
  const site = localeSiteConfig[locale];

  return (
    <html
      lang={site.lang}
      className={`${display.variable} ${sans.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/25">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
