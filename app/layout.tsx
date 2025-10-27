import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import "@/app/globals.css";
import Header from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import { TodosProvider } from "@/context/TodosContext";

const poppins = Poppins({
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Todo App",
  description: "Build using Next.js and used local storage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${poppins.className} antialiased`}>
        <AuthProvider>
          <Header />
          <TodosProvider>{children}</TodosProvider>
        </AuthProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
