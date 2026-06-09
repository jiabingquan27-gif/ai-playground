import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-playground.example.com"),
  title: {
    default: "AI游乐园 - 发现AI的100种玩法",
    template: "%s | AI游乐园"
  },
  description:
    "AI游乐园为完全不懂AI的新手提供 AI 工具导航和玩法实验室，点击玩法或工具卡片即可进入官方站点开始体验。",
  keywords: [
    "AI导航",
    "AI工具",
    "AI音乐",
    "AI绘画",
    "AI视频",
    "AI玩法",
    "AI学习",
    "AI科普",
    "AI财经",
    "AI3D",
    "国产AI",
    "ChatGPT",
    "Suno",
    "Kling",
    "Cursor"
  ],
  openGraph: {
    title: "AI游乐园 - 发现AI的100种玩法",
    description: "不会AI？从这里开始。全球热门 AI 工具一站式体验。",
    url: "https://ai-playground.example.com",
    siteName: "AI游乐园",
    locale: "zh_CN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "AI游乐园 - 发现AI的100种玩法",
    description: "为新手准备的 AI 工具导航和玩法实验室。"
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/ai-playground-icon.svg",
    shortcut: "/ai-playground-icon.ico",
    apple: "/ai-playground-icon.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="noise">{children}</body>
    </html>
  );
}
