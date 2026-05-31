/**
 * OG Image Generator - 主编辑器组件
 *
 * 这是应用的核心编辑界面，采用三栏布局：
 * - 左侧：配置面板（表单输入、模板选择器、颜色选择器等）
 * - 中间：Canvas 实时预览（大面积展示）
 * - 右侧/底部：平台预览（展示在不同社交平台的显示效果）
 *
 * 主要功能：
 * - 表单实时双向绑定：输入即时反映到预览
 * - 模板可视化选择器：点击切换模板，自动应用默认样式
 * - 颜色选择器：背景色、文字色、强调色独立设置
 * - 响应式布局：在移动端自动切换为单栏布局
 *
 * 状态管理采用 React useState，所有配置集中在一个 OGImageConfig 对象中。
 */

"use client";

import { useState } from "react";
import type { OGImageConfig } from "@/lib/types";
import { templates, fontOptions } from "@/lib/templates";
import CanvasRenderer from "./canvas-renderer";
import PlatformPreview from "./platform-preview";

/**
 * 默认配置
 *
 * 应用首次加载时使用的初始配置值。
 * 使用 "gradient" 模板作为默认，因为它视觉效果最吸引人。
 */
const defaultConfig: OGImageConfig = {
  title: "使用 OG Image Generator 创建精美社交预览图",
  description: "一键生成适配 Twitter、Facebook、LinkedIn 等平台的 Open Graph 图片，让你的链接分享脱颖而出。",
  authorName: "张三",
  authorAvatarUrl: "",
  backgroundColor: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  textColor: "#ffffff",
  accentColor: "#fbbf24",
  fontFamily: "sans-serif",
  templateId: "gradient",
  showBadge: true,
  badgeText: "NEW",
  logoUrl: "",
};

/**
 * OG 编辑器主组件
 *
 * 管理所有编辑状态，协调子组件之间的数据流。
 */
export default function OGEditor() {
  // 核心配置状态 - 所有子组件共享此状态
  const [config, setConfig] = useState<OGImageConfig>(defaultConfig);

  /**
   * 更新配置的通用方法
   *
   * 通过传入部分配置对象来更新对应的字段。
   * 使用函数式更新确保状态的不可变性。
   *
   * @param updates - 需要更新的配置字段（部分更新）
   */
  const updateConfig = (updates: Partial<OGImageConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }));
  };

  /**
   * 切换模板
   *
   * 当用户选择一个新模板时：
   * 1. 更新 templateId
   * 2. 应用该模板的默认配置（覆盖颜色、字体等）
   * 3. 保留用户的文字内容（title, description, authorName 等）
   *
   * @param templateId - 要切换到的模板 ID
   */
  const switchTemplate = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      setConfig((prev) => ({
        ...prev,
        templateId,
        // 应用模板的默认配置，但保留用户的文字内容
        ...template.defaults,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-700 dark:bg-gray-900/80">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🖼️</span>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">OG Image Generator</h1>
          </div>
          <a
            href="/"
            className="text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            ← 返回首页
          </a>
        </div>
      </header>

      {/* 主体三栏布局 */}
      <div className="mx-auto max-w-[1600px] p-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr] xl:grid-cols-[320px_1fr_320px]">
          {/* ========== 左侧配置面板 ========== */}
          <aside className="order-2 space-y-4 lg:order-1">
            <ConfigPanel
              config={config}
              updateConfig={updateConfig}
              switchTemplate={switchTemplate}
            />
          </aside>

          {/* ========== 中间 Canvas 预览 ========== */}
          <main className="order-1 lg:order-2">
            <CanvasRenderer config={config} />
          </main>

          {/* ========== 右侧平台预览 ========== */}
          <aside className="order-3 space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                📱 平台预览
              </h2>
              <p className="mb-3 text-xs text-gray-500">
                查看生成的图片在不同社交平台上的显示效果
              </p>
              <PlatformPreview config={config} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/**
 * 配置面板的属性接口
 */
interface ConfigPanelProps {
  /** 当前配置 */
  config: OGImageConfig;
  /** 更新配置的方法 */
  updateConfig: (updates: Partial<OGImageConfig>) => void;
  /** 切换模板的方法 */
  switchTemplate: (templateId: string) => void;
}

/**
 * 配置面板组件
 *
 * 包含所有编辑控件，分为以下几个区块：
 * 1. 模板选择器（可视化缩略图）
 * 2. 文字内容（标题、描述、作者）
 * 3. 颜色设置（背景色、文字色、强调色）
 * 4. 字体选择
 * 5. 额外选项（徽章、Logo）
 */
function ConfigPanel({ config, updateConfig, switchTemplate }: ConfigPanelProps) {
  return (
    <div className="space-y-4">
      {/* 模板选择器 */}
      <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          🎨 模板选择
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => switchTemplate(tpl.id)}
              className={`group relative overflow-hidden rounded-lg border-2 p-1 transition-all ${
                config.templateId === tpl.id
                  ? "border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-800"
                  : "border-gray-200 hover:border-gray-300 dark:border-gray-600 dark:hover:border-gray-500"
              }`}
            >
              {/* 模板缩略图 - 用渐变色块表示 */}
              <div
                className="h-12 rounded-md"
                style={{
                  background: tpl.previewColors[0] === "#ffffff"
                    ? `linear-gradient(135deg, ${tpl.previewColors[0]}, ${tpl.previewColors[1]})`
                    : `linear-gradient(135deg, ${tpl.previewColors.join(", ")})`,
                }}
              />
              {/* 模板名称 */}
              <p className="mt-1 text-[10px] font-medium text-gray-600 dark:text-gray-400">
                {tpl.name}
              </p>
              {/* 选中指示器 */}
              {config.templateId === tpl.id && (
                <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[10px] text-white">
                  ✓
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 文字内容输入 */}
      <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          ✏️ 内容编辑
        </h2>
        <div className="space-y-3">
          {/* 标题输入 */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              标题 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={config.title}
              onChange={(e) => updateConfig({ title: e.target.value })}
              placeholder="输入标题..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* 描述输入 */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              描述
            </label>
            <textarea
              value={config.description}
              onChange={(e) => updateConfig({ description: e.target.value })}
              placeholder="输入描述文字..."
              rows={3}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500 resize-none"
            />
          </div>

          {/* 作者名称输入 */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              作者名称
            </label>
            <input
              type="text"
              value={config.authorName}
              onChange={(e) => updateConfig({ authorName: e.target.value })}
              placeholder="输入作者名称..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500"
            />
          </div>

          {/* 作者头像 URL */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              作者头像 URL
            </label>
            <input
              type="url"
              value={config.authorAvatarUrl}
              onChange={(e) => updateConfig({ authorAvatarUrl: e.target.value })}
              placeholder="https://example.com/avatar.jpg"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* 颜色设置 */}
      <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          🎨 颜色设置
        </h2>
        <div className="space-y-3">
          {/* 背景色选择器 */}
          <ColorPicker
            label="背景色"
            value={config.backgroundColor}
            onChange={(v) => updateConfig({ backgroundColor: v })}
          />
          {/* 文字色选择器 */}
          <ColorPicker
            label="文字颜色"
            value={config.textColor}
            onChange={(v) => updateConfig({ textColor: v })}
          />
          {/* 强调色选择器 */}
          <ColorPicker
            label="强调色"
            value={config.accentColor}
            onChange={(v) => updateConfig({ accentColor: v })}
          />
        </div>
      </section>

      {/* 字体选择 */}
      <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          🔤 字体选择
        </h2>
        <select
          value={config.fontFamily}
          onChange={(e) => updateConfig({ fontFamily: e.target.value })}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-indigo-500"
        >
          {fontOptions.map((font) => (
            <option key={font.value} value={font.value}>
              {font.label} ({font.category})
            </option>
          ))}
        </select>
      </section>

      {/* 额外选项 */}
      <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
          ⚡ 额外选项
        </h2>
        <div className="space-y-3">
          {/* 徽章开关 */}
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-500">
              显示徽章
            </label>
            <button
              onClick={() => updateConfig({ showBadge: !config.showBadge })}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                config.showBadge ? "bg-indigo-500" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  config.showBadge ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          {/* 徽章文字输入 */}
          {config.showBadge && (
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-500">
                徽章文字
              </label>
              <input
                type="text"
                value={config.badgeText}
                onChange={(e) => updateConfig({ badgeText: e.target.value })}
                placeholder="NEW, PRO, FREE..."
                className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500"
              />
            </div>
          )}

          {/* Logo URL 输入 */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Logo URL
            </label>
            <input
              type="url"
              value={config.logoUrl}
              onChange={(e) => updateConfig({ logoUrl: e.target.value })}
              placeholder="https://example.com/logo.png"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * 颜色选择器的属性接口
 */
interface ColorPickerProps {
  /** 标签文字 */
  label: string;
  /** 当前颜色值 */
  value: string;
  /** 颜色变化时的回调函数 */
  onChange: (value: string) => void;
}

/**
 * 颜色选择器组件
 *
 * 结合了原生 color input（提供颜色选择面板）
 * 和文本输入框（支持手动输入 hex/rgb 值）。
 * 对于渐变值，只显示文本输入框。
 */
function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  // 判断是否为渐变值 - 渐变不能用 color picker 选择
  const isGradient = value.startsWith("linear-gradient");

  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-gray-500">
        {label}
      </label>
      <div className="flex gap-2">
        {/* 文本输入框 - 始终显示 */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs text-gray-900 outline-none transition-colors focus:border-indigo-400 focus:bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-indigo-500"
        />
        {/* 原生颜色选择器 - 仅对非渐变值显示 */}
        {!isGradient && (
          <input
            type="color"
            value={value.startsWith("#") ? value : "#000000"}
            onChange={(e) => onChange(e.target.value)}
            className="h-8 w-8 cursor-pointer rounded-lg border border-gray-200 p-0.5 dark:border-gray-600"
          />
        )}
      </div>
    </div>
  );
}
