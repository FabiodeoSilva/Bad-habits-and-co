import "@fontsource/anton/latin-400.css";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/config/site";
import "./globals.css";
import "./club.css";
export const metadata: Metadata = {
  title: {default:site.name,template:"%s | "+site.name},
  description:site.description,
  robots:{index:false,follow:false},
};
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="en-US"><body><a className="skip" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}
