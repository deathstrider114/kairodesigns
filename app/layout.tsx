import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kairo Designs — Made to stand out.",
  description: "Creative design for Discord communities and Roblox experiences.",
  metadataBase: new URL("https://kairodesigns.vercel.app"),
  openGraph: { title: "Kairo Designs", description: "Made to stand out.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
