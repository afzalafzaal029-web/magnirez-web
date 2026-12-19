import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { StructuredData } from "@/components/structured-data";
import { siteUrl } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle =
  "Magnirez — Native C++20 FFmpeg 4K/8K Video Upscaler CLI";

const siteDescription =
  "Magnirez is a native Windows x64 CLI built directly on FFmpeg C APIs. Hardware-first NVENC/QSV/AMF encoding with automatic CPU fallback, Lanczos scaling, atomic output replacement, and verified benchmarks.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Magnirez",
  generator: "Afzaal Chandio",
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
  keywords: [
    "Magnirez",
    "Afzaal Chandio",
    "FFmpeg",
    "FFmpeg C API",
    "C++20",
    "native C++ CLI",
    "video upscaler",
    "4K upscaling",
    "8K upscaling",
    "NVENC",
    "Intel QSV",
    "AMD AMF",
    "libx264",
    "libx265",
    "libswscale",
    "Lanczos scaling",
    "Windows CLI",
    "portable CLI",
    "video encoding",
  ],
  authors: [
    {
      name: "Afzaal Chandio",
      url: "https://portfolioafzaal.vercel.app",
    },
  ],
  creator: "Afzaal Chandio",
  publisher: "Afzaal Chandio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Magnirez",
    url: "/",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/magnirez.png",
        width: 1200,
        height: 630,
        alt: "Magnirez — Native C++20 FFmpeg 4K/8K Video Upscaler CLI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/magnirez.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"){document.documentElement.classList.remove("dark");}else if(t==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main-content"
          className="sr-only z-[60] rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Skip to content
        </a>
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <StructuredData />
      </body>
    </html>
  );
}