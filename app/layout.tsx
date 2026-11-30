import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOCRAMPS® — The Office of Everyday Male Difficulties",
  description: "An independent editorial project documenting the everyday complications, expectations and unfiled complaints of being a man.",
  applicationName: "NOCRAMPS",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
