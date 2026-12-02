
import { Suspense } from "react";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PayNowButton from "@/components/PayNowButton";
import Chatbot from "@/components/Chatbot";
import { SITE_URL, SITE_NAME, SITE_DESC, SAME_AS } from "@/lib/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: "Arts by Core9 — Logo, Banner, Twitch Panel & Book Cover Design",
  description: SITE_DESC,

  // AC9 favicon
  icons: {
    icon: [
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    shortcut: "/favicon.webp",
  },

  keywords: [
    "logo design",
    "Twitch panels",
    "stream banners",
    "book cover design",
    "art and design studio",
    "Core9",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Arts by Core9 — Art & Design Studio",
    description: SITE_DESC,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Arts by Core9 — Art & Design Studio",
    description: SITE_DESC,
  },

  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: "Core9 Digital",
  url: SITE_URL,
  logo: `${SITE_URL}/new_logo.webp`,
  description: SITE_DESC,
  address: {
    "@type": "PostalAddress",
    addressLocality: "San José",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: SAME_AS,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.className} bg-[#050507] text-white antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <Suspense fallback={null}>
          <Header />
        </Suspense>

        <main>{children}</main>

        <PayNowButton />
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
