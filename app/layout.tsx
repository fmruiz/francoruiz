import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"


export const metadata: Metadata = {
  title: "Franco Ruiz — Staff Frontend Engineer & Technical Leadership",
  description: "Staff-level frontend engineer focused on architecture, systems, and scale. Experience building complex platforms, leading technical direction, and advising teams on long-term engineering decisions.",
  keywords: [
    "Franco Ruiz",
    "Staff Frontend Engineer",
    "Frontend Engineer",
    "Software Engineer",
    "React",
    "TypeScript",
    "Next.js",
    "Technical Leadership",
    "Web Development",
    "Frontend Architecture",
    "System Design",
  ],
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
    canonical: "https://francoruiz.dev",
  },
  openGraph: {
    title: "Franco Ruiz — Staff Frontend Engineer & Technical Leadership",
    description: "Staff-level frontend engineer focused on architecture, systems, and scale. Experience building complex platforms, leading technical direction, and advising teams on long-term engineering decisions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Franco Ruiz — Staff Frontend Engineer & Technical Leadership",
    description: "Staff-level frontend engineer focused on architecture, systems, and scale. Experience building complex platforms, leading technical direction, and advising teams on long-term engineering decisions.",
    creator: "@francomruiz",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="font-sans antialiased"
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
