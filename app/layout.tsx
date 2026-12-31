import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nidhi Astrology | Guidance for Your Journey",
  description: "Explore astrology consultations and personalised guidance with Nidhi Astrology.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
