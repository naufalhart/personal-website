import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteDescription =
  "Naufal Hartono: Computer Science undergraduate at Universiti Putra Malaysia and undergraduate researcher in quantum computing at the Research Center for Quantum Physics, BRIN.";

export const metadata: Metadata = {
  metadataBase: new URL("https://naufalhartono.com"),
  title: "Naufal Hartono",
  description: siteDescription,
  authors: [{ name: "Naufal Hartono" }],
  openGraph: {
    title: "Naufal Hartono",
    description: siteDescription,
    url: "/",
    siteName: "Naufal Hartono",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
