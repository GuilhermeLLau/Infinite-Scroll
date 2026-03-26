import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // escolha os pesos que quiser
});

export const metadata: Metadata = {
  title: "Infinite Scroll",
  description: "App criado para teste prático",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${rethinkSans.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-100">{children}</body>
    </html>
  );
}
