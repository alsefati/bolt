import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://the-ai-native-cmo.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "The AI-Native CMO — A Guide for Marketing Leaders in the Post-AI World",
  description:
    "The definitive playbook for CMOs and marketing leaders who want to lead — not just survive — in a world reshaped by AI. Join the waitlist.",
  keywords: [
    "AI marketing",
    "CMO",
    "marketing leadership",
    "AI-native marketing",
    "Al Sefati",
    "post-AI marketing",
  ],
  authors: [{ name: "Al Sefati" }],
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%236366f1'/%3E%3Ctext x='50' y='68' font-size='58' font-family='Georgia,serif' fill='white' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E",
      },
    ],
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title:
      "The AI-Native CMO — A Guide for Marketing Leaders in the Post-AI World",
    description:
      "The definitive playbook for CMOs and marketing leaders who want to lead — not just survive — in a world reshaped by AI.",
    siteName: "The AI-Native CMO",
  },
  twitter: {
    card: "summary_large_image",
    title: "The AI-Native CMO",
    description:
      "The definitive playbook for marketing leaders in the post-AI world. Join the waitlist.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Google Analytics is gated behind an env var so it only loads in production
  // once you configure it. Set it in your Vercel project (or .env.local):
  //   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        {children}

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
