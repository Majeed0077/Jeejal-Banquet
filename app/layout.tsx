import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700"],
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "JEEJAL HALL | Wedding & Event Venue",
  description: "JEEJAL HALL - Sindhi Shaadi Hall in Town, Sindh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${display.variable} ${body.variable} bg-ivory font-body text-ink antialiased`}>
        <div className="min-h-screen bg-ivory">
          <div className="mx-auto w-full">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
