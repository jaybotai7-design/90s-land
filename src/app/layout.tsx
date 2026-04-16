import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Dial-Up Depot | 90s.land",
  description:
    "A retro-modern nostalgia portal built like a Windows 98 desktop with channel surfing TV energy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
