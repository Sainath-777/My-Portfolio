import "./globals.css";
import ClientProviders from "../components/ClientProviders";
import { allowIndexing, profile } from "../lib/profile";

export const metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  robots: { index: allowIndexing, follow: allowIndexing },
  openGraph: {
    type: "website",
    title: profile.name,
    description: profile.description,
    siteName: profile.name,
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#031334" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/English.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body id="top" className="english-text min-h-screen bg-[#F3E8DC] text-[#021C49] dark:bg-[#031334] dark:text-[#FAF6F0]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-lg focus:bg-[#021C49] focus:px-4 focus:py-3 focus:text-white focus:outline-2 focus:outline-offset-2">
          Skip to main content
        </a>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
