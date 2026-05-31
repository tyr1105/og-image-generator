/**
 * OG Image Generator - 着陆页（首页）
 *
 * 这是应用的入口页面，展示产品介绍和引导用户进入编辑器。
 *
 * 页面结构：
 * 1. 导航栏 - Logo + 品牌名 + CTA 按钮
 * 2. 英雄区 - 大标题、副标题、CTA 按钮、动态渐变背景
 * 3. 特性展示 - 列出支持的平台和核心功能
 * 4. 使用步骤 - 3 步教学（选择模板 → 自定义内容 → 下载）
 * 5. 页脚 - 版权信息
 *
 * 设计理念：
 * - 使用大量动画和渐变效果营造现代感
 * - 信息层次清晰，引导用户快速理解并开始使用
 * - 响应式设计，适配桌面和移动端
 */

import Link from "next/link";

/**
 * 支持的平台列表
 *
 * 用于在特性区域展示支持的所有社交平台。
 * 每个条目包含平台名称和代表 emoji。
 */
const supportedPlatforms = [
  { name: "Twitter / X", emoji: "𝕏" },
  { name: "Facebook", emoji: "📘" },
  { name: "LinkedIn", emoji: "💼" },
  { name: "Slack", emoji: "💬" },
  { name: "Discord", emoji: "🎮" },
  { name: "Telegram", emoji: "✈️" },
];

/**
 * 核心特性列表
 *
 * 用于在特性区域展示产品的核心卖点。
 */
const features = [
  {
    icon: "🎨",
    title: "6 种精美模板",
    description: "从极简到开发者风格，提供多种预设模板，一键切换不同视觉风格。",
  },
  {
    icon: "✏️",
    title: "实时编辑预览",
    description: "所见即所得的编辑体验，所有修改即时反映到画布预览中。",
  },
  {
    icon: "📱",
    title: "多平台预览",
    description: "同时查看图片在 Twitter、Facebook、LinkedIn 等平台的真实显示效果。",
  },
  {
    icon: "🎯",
    title: "完美尺寸",
    description: "标准 1200×630px OG 图片尺寸，完美适配所有社交平台要求。",
  },
  {
    icon: "🚀",
    title: "零配置导出",
    description: "一键下载高质量 PNG 图片，无需注册，无需登录，完全免费。",
  },
  {
    icon: "💎",
    title: "完全自定义",
    description: "颜色、字体、徽章、Logo，每个细节都由你掌控。",
  },
];

/**
 * 使用步骤数据
 *
 * 展示如何使用本工具的 3 个简单步骤。
 */
const steps = [
  {
    step: "01",
    title: "选择模板",
    description: "从 6 种精心设计的模板中选择一个作为起点，每种模板都有独特的视觉风格。",
  },
  {
    step: "02",
    title: "自定义内容",
    description: "编辑标题、描述、作者信息，调整颜色和字体，实时预览效果。",
  },
  {
    step: "03",
    title: "下载使用",
    description: "一键下载 PNG 图片，查看各平台预览效果，将图片部署到你的网站。",
  },
];

/**
 * 着陆页组件
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* ========== 导航栏 ========== */}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🖼️</span>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              OG Image Generator
            </span>
          </div>
          <Link
            href="/generate"
            className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-xl active:scale-95 dark:shadow-indigo-900/30"
          >
            开始创建 →
          </Link>
        </div>
      </nav>

      {/* ========== 英雄区 ========== */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        {/* 动态渐变背景 - 使用多层渐变和动画营造视觉深度 */}
        <div className="absolute inset-0 -z-10">
          {/* 主渐变层 */}
          <div
            className="absolute inset-0 animate-pulse"
            style={{
              background:
                "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f472b6 100%)",
            }}
          />
          {/* 半透明白色遮罩 - 降低渐变亮度 */}
          <div className="absolute inset-0 bg-white/85 dark:bg-gray-950/85" />
          {/* 装饰性圆形光斑 */}
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />
        </div>

        {/* 英雄区内容 */}
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          {/* 顶部徽章 */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 dark:border-indigo-800 dark:bg-indigo-950">
            <span className="text-sm">✨</span>
            <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
              免费开源 · 无需注册 · 即开即用
            </span>
          </div>

          {/* 大标题 */}
          <h1 className="mb-6 text-5xl font-black leading-tight tracking-tight text-gray-900 dark:text-white sm:text-6xl md:text-7xl">
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              OG Image
            </span>
            <br />
            Generator
          </h1>

          {/* 副标题 */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 dark:text-gray-400 sm:text-xl">
            在几秒钟内创建精美的社交预览图片。
            <br className="hidden sm:block" />
            支持 Twitter、Facebook、LinkedIn 等主流平台，让你的链接分享脱颖而出。
          </p>

          {/* CTA 按钮组 */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/generate"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-indigo-300/40 transition-all hover:shadow-2xl hover:shadow-indigo-400/40 active:scale-95 dark:shadow-indigo-900/40"
            >
              🚀 开始创建
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <span className="text-sm text-gray-400">
              无需登录 · 完全免费
            </span>
          </div>

          {/* 模拟预览图 - 展示生成效果 */}
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-gray-200/50 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 shadow-2xl">
              <div className="rounded-xl bg-white/10 p-8 backdrop-blur-sm dark:bg-black/10">
                <div className="flex h-48 items-center justify-center sm:h-56">
                  <p className="max-w-lg text-center text-2xl font-bold text-white sm:text-3xl">
                    你的精美预览图
                    <br />
                    将在这里生成 ✨
                  </p>
                </div>
              </div>
            </div>
            {/* 装饰性浮动徽章 */}
            <div className="absolute -right-4 -top-4 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-lg dark:border-gray-700 dark:bg-gray-800">
              <span className="text-sm font-medium text-gray-900 dark:text-white">1200 × 630px</span>
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-lg dark:border-gray-700 dark:bg-gray-800">
              <span className="text-sm font-medium text-green-600">✓ PNG 格式</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 支持平台展示 ========== */}
      <section className="border-t border-gray-100 bg-gray-50 py-20 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-8 text-center text-sm font-semibold tracking-widest text-gray-400 uppercase">
            兼容主流社交平台
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {supportedPlatforms.map((platform) => (
              <div
                key={platform.name}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                <span className="text-lg">{platform.emoji}</span>
                {platform.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 核心特性 ========== */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* 标题 */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              为什么选择 OG Image Generator？
            </h2>
            <p className="mx-auto max-w-2xl text-gray-500 dark:text-gray-400">
              功能强大、易于使用，帮助你创建令人惊艳的社交预览图片
            </p>
          </div>

          {/* 特性卡片网格 */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-indigo-200 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-800"
              >
                <span className="mb-4 inline-block text-4xl transition-transform group-hover:scale-110">
                  {feature.icon}
                </span>
                <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 使用步骤 ========== */}
      <section className="border-t border-gray-100 bg-gray-50 py-24 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6">
          {/* 标题 */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              三步创建完美预览图
            </h2>
            <p className="mx-auto max-w-2xl text-gray-500 dark:text-gray-400">
              简单直观的操作流程，从选择模板到下载成品只需一分钟
            </p>
          </div>

          {/* 步骤卡片 */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((item, index) => (
              <div key={item.step} className="relative text-center">
                {/* 步骤编号 */}
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-black text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30">
                  {item.step}
                </div>
                {/* 连接线（仅桌面端显示） */}
                {index < steps.length - 1 && (
                  <div className="absolute right-0 top-8 hidden h-0.5 w-full translate-x-1/2 bg-gradient-to-r from-indigo-300 to-purple-300 md:block dark:from-indigo-700 dark:to-purple-700" />
                )}
                <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 最终 CTA ========== */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
            准备好创建了吗？
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-lg text-gray-500 dark:text-gray-400">
            现在就开始设计你的社交预览图片，完全免费，无需注册。
          </p>
          <Link
            href="/generate"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-10 py-5 text-xl font-bold text-white shadow-xl shadow-indigo-300/40 transition-all hover:shadow-2xl hover:shadow-indigo-400/40 active:scale-95 dark:shadow-indigo-900/40"
          >
            🖼️ 开始创建 OG 图片
          </Link>
        </div>
      </section>

      {/* ========== 页脚 ========== */}
      <footer className="border-t border-gray-100 py-8 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-xl">🖼️</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                OG Image Generator
              </span>
            </div>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} OG Image Generator. 免费开源工具。
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
