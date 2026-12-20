import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import AuthSuccessNotifier from "@/components/auth/AuthSuccessNotifier";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Car Wash",
    template: "%s | Car Wash",
  },
  description: "Book a car wash service online, choose your branch, and pay securely.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Reads the pathname -> needs a Suspense boundary with cacheComponents. */}
        <Suspense fallback={null}>
          <AuthSuccessNotifier />
        </Suspense>
        <Toaster>{children}</Toaster>
      </body>
    </html>
  );
}
