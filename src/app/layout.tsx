import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "@/styles/globals.css";

import { siteConfig } from "@/config/site";
import { SpeedInsightsWrapper } from "@/components/SpeedInsightsWrapper";
import { TailwindIndicator } from "@/components/TailwindIndicator";
import { ThemeProvider } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [],
  authors: [
    {
      name: "Vikas Singh",
      url: "https://portfolio-vdrl.vercel.app/",
    },
  ],
  creator: "Vikas Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    creator: siteConfig.links.twitter.href.split("/").pop(),
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/github-profile.png",
    apple: "/github-profile.png",
  },
  manifest: `${siteConfig.url}/site.webmanifest`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <TailwindIndicator />
        {process.env.NODE_ENV === "production" && <SpeedInsightsWrapper />}
      </body>
    </html>
  );
}
