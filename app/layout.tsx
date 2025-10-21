import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { TodosProvider } from "@/context/TodosContext";

const roboto = Roboto({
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
    <html lang="en">
      <body className={`${roboto.className} antialiased`}>
        <TodosProvider>{children}</TodosProvider>
      </body>
    </html>
  );
}
