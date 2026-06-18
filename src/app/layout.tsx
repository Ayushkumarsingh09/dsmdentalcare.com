import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { GSAPProvider } from "@/components/providers/gsap-provider";
import { getLocalBusinessSchema, getFAQSchema } from "@/lib/structured-data";
import { clinic } from "@/lib/data";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dsmdentalcare.com"),
  title: {
    default: `${clinic.name} | Family Dentistry in Des Moines, IA`,
    template: `%s | ${clinic.shortName}`,
  },
  description:
    "Des Moines Dental Care provides compassionate family dentistry for all ages. Cosmetic dentistry, implants, CAD/CAM crowns, emergency care & more. Call (515) 288-3543.",
  keywords: [
    "dentist Des Moines",
    "family dentistry",
    "cosmetic dentistry",
    "dental implants",
    "emergency dentist",
    "Casey Gremore DDS",
    "Des Moines Dental Care",
  ],
  authors: [{ name: clinic.name }],
  creator: clinic.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.dsmdentalcare.com",
    siteName: clinic.shortName,
    title: `${clinic.shortName} | Modern Family Dentistry in Des Moines`,
    description: clinic.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${clinic.shortName} - Family Dentistry in Des Moines`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${clinic.shortName} | Family Dentistry`,
    description: clinic.description,
    images: ["/og-image.jpg"],
  },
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
  alternates: {
    canonical: "https://www.dsmdentalcare.com",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0c8ee6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = getLocalBusinessSchema();
  const faqSchema = getFAQSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      </head>
      <body
        className={`${dmSans.variable} ${playfair.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <GSAPProvider>{children}</GSAPProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
