import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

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
    default: "中国打工人的港湾 - 法律援助与真相",
    template: "%s - 中国打工人的港湾",
  },
  description: "每一个打工人都需要法律援助以及世界的真相。提供劳动法科普、维权指南、实用模板和深度文章。",
  keywords: ["劳动法", "法律援助", "维权", "打工人", "劳动仲裁", "加班费", "社保", "劳动合同", "996", "劳务派遣"],
  authors: [{ name: "中国打工人的港湾编辑部" }],
  creator: "中国打工人的港湾",
  publisher: "中国打工人的港湾",
  metadataBase: new URL('https://worker-haven.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://worker-haven.vercel.app',
    title: '中国打工人的港湾 - 法律援助与真相',
    description: '每一个打工人都需要法律援助以及世界的真相。提供劳动法科普、维权指南、实用模板和深度文章。',
    siteName: '中国打工人的港湾',
  },
  twitter: {
    card: 'summary_large_image',
    title: '中国打工人的港湾 - 法律援助与真相',
    description: '每一个打工人都需要法律援助以及世界的真相。',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
