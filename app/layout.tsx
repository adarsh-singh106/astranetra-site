import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASTRANETRA — Educational Malware Simulator",
  description: "An educational Node.js tool that simulates how malware operates — reconnaissance, filesystem mapping, data exfiltration, persistence, and PATH hijacking — entirely on your local machine.",
  keywords: ["malware simulator", "educational", "cybersecurity", "nodejs", "hackathon"],
  openGraph: {
    title: "ASTRANETRA ⚡",
    description: "See exactly how malware works — then undo it.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
