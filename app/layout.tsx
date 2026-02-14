import type { Metadata } from "next";
import { Merriweather, Open_Sans } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["vietnamese"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tìm Nửa Kia Hoàn Hảo Của Bạn 💘",
  description: "Một bài quiz tương hợp vui nhộn để tìm người Valentine hoàn hảo!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${merriweather.variable} ${openSans.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
