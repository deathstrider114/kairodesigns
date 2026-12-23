import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "./components/SiteShell";

export const metadata: Metadata = {
  title: "Kairo Designs — Design for communities and creators.",
  description: "Discord, Roblox and web design by Kairo Designs.",
  metadataBase: new URL("https://kairodesigns.vercel.app"),
  openGraph: { title: "Kairo Designs", description: "Discord, Roblox and web design.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}</body></html>;
}
