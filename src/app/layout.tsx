/**
 * OG Image Generator - 根布局组件
 *
 * 这是整个应用的根布局，所有页面都共享这个布局。
 * 主要功能：
 * - 设置 HTML 语言和字体
 * - 配置全局 SEO 元数据（title, description, Open Graph）
 * - 引入全局样式文件
 * - 配置 viewport（响应式适配）
 *
 * 使用 Next.js 15 App Router 的 metadata API 设置 SEO 信息。
 */

import type { Metadata, Viewport } from "next";
import "./globals.css";

/**
 * SEO 元数据配置
 *
 * 设置了完整的 SEO 信息，包括：
 * - 页面标题和描述
 * - Open Graph 标签（用于社交媒体分享预览）
 * - Twitter Card 标签
 * - 关键词和作者信息
 */
export const metadata: Metadata = {
  title: "OG Image Generator - 免费创建社交预览图片",
  description:
    "一键生成精美的 Open Graph 社交预览图片，支持 Twitter/X、Facebook、LinkedIn、Slack、Discord 等平台。提供多种模板和自定义选项，让你的链接分享脱颖而出。",
  keywords: [
    "OG Image Generator",
    "Open Graph",
    "社交预览图",
    "Twitter Card",
    "Facebook 分享",
    "LinkedIn 预览",
    "图片生成器",
    "SEO 工具",
    "meta 标签",
  ],
  authors: [{ name: "OG Image Generator" }],
  openGraph: {
    title: "OG Image Generator - 免费创建社交预览图片",
    description:
      "一键生成精美的 Open Graph 社交预览图片，支持多种平台和模板。",
    type: "website",
    locale: "zh_CN",
    siteName: "OG Image Generator",
  },
  twitter: {
    card: "summary_large_image",
    title: "OG Image Generator - 免费创建社交预览图片",
    description:
      "一键生成精美的 Open Graph 社交预览图片，支持多种平台和模板。",
  },
};

/**
 * Viewport 配置
 *
 * 确保页面在移动设备上正确缩放和显示。
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6366f1",
};

/**
 * 根布局组件
 *
 * @param children - 子页面组件
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
