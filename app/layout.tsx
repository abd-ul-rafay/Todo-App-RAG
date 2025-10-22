import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { TodosProvider } from "@/context/TodosContext";
import Header from "@/components/Header";
import "@/app/globals.css";

const poppins = Poppins({ weight: "400" });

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
        <Header />
        <TodosProvider>{children}</TodosProvider>
      </body>
    </html>
  );
}
