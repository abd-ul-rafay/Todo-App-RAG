import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "@/app/globals.css";
import Providers from "@/app/providers";
import Header from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import AIChatModal from "@/components/AIChatModel";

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
          <AIChatModal />
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
