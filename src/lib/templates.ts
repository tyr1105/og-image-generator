/**
 * OG Image Generator - 模板定义文件
 *
 * 包含 6 种预设模板，每种模板都有独特的视觉风格：
 * 1. minimal - 极简白色背景，大标题居中，优雅简洁
 * 2. gradient - 蓝紫色渐变背景，白色文字，现代感强
 * 3. dark - 深色背景，鲜艳强调色，酷炫现代
 * 4. glassmorphism - 毛玻璃效果 + 渐变，2026 潮流美学
 * 5. developer - 代码编辑器风格，等宽字体，程序员最爱
 * 6. magazine - 杂志封面风格，大字体排版，大胆醒目
 *
 * 每个模板的 defaults 会覆盖用户当前配置中的对应字段。
 */

import type { OGTemplate } from "./types";

/**
 * 所有可用模板的数组
 *
 * 在模板选择器中遍历此数组显示所有选项。
 * 每个模板的 previewColors 用于生成缩略图的渐变效果。
 */
export const templates: OGTemplate[] = [
  {
    id: "minimal",
    name: "极简",
    description: "干净的白色背景，大标题居中，优雅简洁的设计风格",
    previewColors: ["#ffffff", "#f8f9fa"],
    defaults: {
      backgroundColor: "#ffffff",
      textColor: "#1a1a2e",
      accentColor: "#6366f1",
      fontFamily: "sans-serif",
    },
  },
  {
    id: "gradient",
    name: "渐变",
    description: "蓝紫色渐变背景搭配白色文字，充满现代感",
    previewColors: ["#667eea", "#764ba2"],
    defaults: {
      backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      textColor: "#ffffff",
      accentColor: "#fbbf24",
      fontFamily: "sans-serif",
    },
  },
  {
    id: "dark",
    name: "暗黑",
    description: "深色背景配以鲜艳强调色，营造酷炫的视觉效果",
    previewColors: ["#0f0f23", "#1a1a3e"],
    defaults: {
      backgroundColor: "#0f0f23",
      textColor: "#e2e8f0",
      accentColor: "#22d3ee",
      fontFamily: "sans-serif",
    },
  },
  {
    id: "glassmorphism",
    name: "毛玻璃",
    description: "渐变背景上的毛玻璃效果，2026 年最流行的设计趋势",
    previewColors: ["#a78bfa", "#f472b6"],
    defaults: {
      backgroundColor: "linear-gradient(135deg, #a78bfa 0%, #f472b6 50%, #fb923c 100%)",
      textColor: "#ffffff",
      accentColor: "#ffffff",
      fontFamily: "sans-serif",
    },
  },
  {
    id: "developer",
    name: "开发者",
    description: "代码编辑器风格，等宽字体，深色主题配语法高亮色彩",
    previewColors: ["#1e1e1e", "#2d2d2d"],
    defaults: {
      backgroundColor: "#1e1e1e",
      textColor: "#d4d4d4",
      accentColor: "#4ec9b0",
      fontFamily: "monospace",
    },
  },
  {
    id: "magazine",
    name: "杂志",
    description: "大胆的杂志封面风格，超大字体排版，视觉冲击力强",
    previewColors: ["#dc2626", "#fbbf24"],
    defaults: {
      backgroundColor: "#fafafa",
      textColor: "#111111",
      accentColor: "#dc2626",
      fontFamily: "serif",
    },
  },
];

/**
 * 可选字体列表
 *
 * 提供三大类字体选择：
 * - sans-serif: 现代无衬线体，适合大多数场景
 * - serif: 传统衬线体，适合正式、文艺场景
 * - monospace: 等宽字体，适合技术/开发者场景
 */
export const fontOptions = [
  { value: "sans-serif", label: "Sans Serif", category: "sans-serif" as const },
  { value: "serif", label: "Serif", category: "serif" as const },
  { value: "monospace", label: "Monospace", category: "monospace" as const },
  { value: "Arial", label: "Arial", category: "sans-serif" as const },
  { value: "Georgia", label: "Georgia", category: "serif" as const },
  { value: "Courier New", label: "Courier New", category: "monospace" as const },
];

/**
 * 根据模板 ID 查找模板
 *
 * @param id - 模板唯一标识符
 * @returns 对应的模板对象，找不到则返回 undefined
 */
export function getTemplateById(id: string): OGTemplate | undefined {
  return templates.find((t) => t.id === id);
}
