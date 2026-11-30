import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOCRAMPS® — The Body Has Opinions",
  description: "A very unofficial satirical publication about the small, ridiculous inconveniences of being human.",
  applicationName: "NOCRAMPS",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
