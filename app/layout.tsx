import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOCRAMPS® — The Anti-Itch Office",
  description: "NOCRAMPS is an independent creative project with one mission: less balls itch. Less itch. More peace.",
  applicationName: "NOCRAMPS",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
