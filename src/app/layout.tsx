import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpenMiu - Beginner-Friendly Open Source",
  description: "Your gateway to open source contribution. Find beginner-friendly repositories, learn best practices, and start your open source journey today.",
  keywords: ["open source", "github", "beginner", "contribution", "good first issue", "hacktoberfest"],
  authors: [{ name: "OpenMiu" }],
  openGraph: {
    title: "OpenMiu - Beginner-Friendly Open Source",
    description: "Your gateway to open source contribution.",
    type: "website",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
