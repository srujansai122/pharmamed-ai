import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "@/provider";
import StoreProvider from "@/redux/StoreProvider";
import InitUser from "../InitUser";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PharmaMed-Your Medical delivery Partner",
  description: "Medicines delivery and Drug interation checker platform",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <Provider>
      <StoreProvider>
      <InitUser/>
      <body className="min-h-full flex flex-col bg-linear-to-b from-amber-100">{children}</body>
      </StoreProvider>
      </Provider>
    </html>
  );
}
