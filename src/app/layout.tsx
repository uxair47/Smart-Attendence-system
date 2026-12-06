import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coordinator overview · DYD Attendance",
  description: "Fictional development preview for the DYD programme, University of Kashmir.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#F6F7FB" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
