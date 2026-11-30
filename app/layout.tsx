import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOCRAMPS — Men's Wellbeing & Awareness",
  description: "An awareness project about men's physical health, emotional wellbeing, social expectations and the importance of being heard.",
  applicationName: "NOCRAMPS",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
