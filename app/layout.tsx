import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "LAV Systems", template: "%s | LAV Systems" },
  description:
    "Delivering trusted data processes with DataOps Automation. Plan, deploy, and govern your analytics operations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={urbanist.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
