import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://plyaz.net"),
  title: { default: "PLYAZ | The journey is still in play", template: "%s | PLYAZ" },
  description: "On PLYAZ, players share match footage, clubs post vacancies and fans help fund the next game.",
  icons: { icon: "/brand/plyaz-icon-mark-light.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
