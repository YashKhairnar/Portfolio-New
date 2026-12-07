import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yashkhairnar.com"),
  title: "Yash Khairnar",
  description: "ML/AI engineer and MSCS student at SJSU working across LLMs, reinforcement learning, computer vision, and GPU-accelerated ML.",
  openGraph: {
    title: "Yash Khairnar",
    description: "ML/AI engineer and MSCS student at SJSU working across LLMs, reinforcement learning, computer vision, and GPU-accelerated ML.",
    siteName: "Yash Khairnar",
    locale: "en_US",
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
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
