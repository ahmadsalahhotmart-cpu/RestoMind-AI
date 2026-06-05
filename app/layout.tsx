import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-sans-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RestoMind AI",
  description:
    "AI-powered restaurant operating system for orders, kitchen, menu, finance, and growth.",
};

const directionBootstrapScript = `
(function () {
  try {
    var storedLocale = window.localStorage.getItem("rm-locale");
    var storedDirection = window.localStorage.getItem("rm-direction");
    var locale = storedLocale === "ar" || storedLocale === "en" ? storedLocale : "en";
    var direction =
      storedDirection === "rtl" || storedDirection === "ltr"
        ? storedDirection
        : locale === "ar"
          ? "rtl"
          : "ltr";

    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
  } catch (_) {}
})();
`;

const themeBootstrapScript = `
(function () {
  try {
    var storedTheme = window.localStorage.getItem("rm-theme");
    var theme =
      storedTheme === "light" || storedTheme === "dark" || storedTheme === "system"
        ? storedTheme
        : "system";
    var systemIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var resolvedTheme = theme === "system" ? (systemIsDark ? "dark" : "light") : theme;

    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
    document.documentElement.style.colorScheme = resolvedTheme;
  } catch (_) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${inter.variable} ${ibmPlexSansArabic.variable} h-full antialiased`}
    >
      <head>
        <script
          id="direction-bootstrap"
          dangerouslySetInnerHTML={{ __html: directionBootstrapScript }}
        />
        <script
          id="theme-bootstrap"
          dangerouslySetInnerHTML={{ __html: themeBootstrapScript }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
