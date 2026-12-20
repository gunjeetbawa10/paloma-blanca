import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paloma Blanca Photography | 35mm & 120 Film Weddings — San Diego, CA",
  description:
    "Paloma Connolly — 5.0★ San Diego wedding and elopement photographer blending digital, 35mm, and 120 medium-format film.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,600&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-[#7C8C6E] selection:text-[#F8F5EF]">{children}</body>
    </html>
  );
}
