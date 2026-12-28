import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/SiteShell";

export const metadata: Metadata = {
  title: "Kairo Designs | Graphics, websites and community design",
  description: "Graphics, websites and Discord design for online communities, creators and Roblox projects.",
  metadataBase: new URL("https://kairodesigns.vercel.app"),
  openGraph: { title: "Kairo Designs", description: "Discord, Roblox and web design.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}</body></html>;
}
