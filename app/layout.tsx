import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "@/app/globals.css";
import Header from "@/components/others/Header";
import { Toaster } from "@/components/ui/sonner";
import Providers from "@/components/others/Providers"

const poppins = Poppins({
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "Build using Next.js and Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <Providers>
          <Header />
          {children}
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
