import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const marquis = localFont({
  src: "../marquis/Marquis-Regular.otf",
  variable: "--font-marquis",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arshad Wed Afira | Wedding Invitation",
  description:
    "You are warmly invited by the Nakhwa Family to celebrate the wedding of Arshad and Afira.",
  icons: {
    icon: "/favicon_io/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${marquis.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
