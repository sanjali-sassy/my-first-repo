import type { Metadata } from "next";
import "./globals.css";
import { Sora, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "VRSASolution",
  description:
    "VRSA solution is a creative digital agency offering custom websites, dashboards, e-commerce solutions, branding, UI/UX design, and domain/hosting setup with full support.",
  keywords: [
    "website design",
    "web development",
    "UI UX design",
    "branding agency",
    "ecommerce development",
    "custom dashboard",
    "domain and hosting",
    "digital agency India",
    "VRSASolution",
    "Ronit Rai",
  ],
  authors: [{ name: "Ronit Rai", url: "https://vrsasolution.agency" }],
  creator: "VRSA solution",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "VRSA solution | Custom Websites & Branding",
    description:
      "We create stunning websites, UI/UX, dashboards, and brand identities that help your business grow. Fully custom, fully responsive.",
    url: "https://vrsasolution.com",
    siteName: "VRSA solution",
    images: [
      {
        url: "/vrsasolution.png",
        width: 1200,
        height: 630,
        alt: "VRSA solution - Digital Agency",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VRSA solution | Websites, Apps, UI/UX & Branding",
    description:
      "We build high-performance websites, dashboards, and digital experiences for modern brands.",
    images: ["/vrsasolution.png"],
    creator: "@ronitrai1237",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`  ${sora.variable}
          ${inter.variable}  antialiased`}
      >
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#333",
              color: "#fff",
              borderRadius: "8px",
              padding: "12px 16px",
            },
          }}
        />
      </body>
    </html>
  );
}
