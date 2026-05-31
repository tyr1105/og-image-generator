/**
 * OG Image Generator - 平台预览组件
 *
 * 模拟展示生成的 OG 图片在不同社交媒体平台上的显示效果。
 * 每个平台都有独特的卡片样式和布局：
 *
 * - Twitter/X：summary_large_image 格式，图片在上，标题和描述在下
 * - Facebook：链接分享预览，图片占大面积
 * - LinkedIn：专业社交风格，较正式的卡片
 * - Slack：消息展开预览，紧凑布局
 * - Discord：嵌入卡片，左侧彩色边框条
 *
 * 这些预览帮助用户了解图片在真实环境中的展示效果。
 */

"use client";

import type { OGImageConfig } from "@/lib/types";
import type { FC } from "react";

/** 平台预览组件的属性接口 */
interface PlatformPreviewProps {
  /** 当前 OG 图片配置 */
  config: OGImageConfig;
}

/**
 * 单个平台卡片信息的接口
 * 用于定义每个预览卡片的样式和内容
 */
interface PlatformCard {
  /** 平台唯一标识 */
  id: string;
  /** 平台显示名称 */
  name: string;
  /** 平台 Logo emoji */
  icon: string;
  /** 卡片容器背景色 */
  bg: string;
  /** 域名文字颜色 */
  domainColor: string;
  /** 卡片图片区域的占位色（从配置的背景色派生） */
  imageBg: string;
}

/**
 * 支持的平台列表
 *
 * 定义了所有要展示预览的平台及其基本样式参数。
 * 每个平台的视觉风格尽量还原真实产品 UI。
 */
const platforms: PlatformCard[] = [
  {
    id: "twitter",
    name: "Twitter / X",
    icon: "𝕏",
    bg: "#ffffff",
    domainColor: "#536471",
    imageBg: "#f7f9f9",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: "f",
    bg: "#ffffff",
    domainColor: "#65676b",
    imageBg: "#f0f2f5",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: "in",
    bg: "#ffffff",
    domainColor: "#00000099",
    imageBg: "#eef3f8",
  },
  {
    id: "slack",
    name: "Slack",
    icon: "S",
    bg: "#ffffff",
    domainColor: "#1d1c1d",
    imageBg: "#f8f8f8",
  },
  {
    id: "discord",
    name: "Discord",
    icon: "D",
    bg: "#2f3136",
    domainColor: "#b5bac1",
    imageBg: "#1a1b1e",
  },
];

/**
 * 截断文字工具函数
 *
 * 当文字超过最大长度时，截断并添加省略号。
 *
 * @param text - 原始文字
 * @param maxLen - 最大长度
 * @returns 截断后的文字
 */
const truncate = (text: string, maxLen: number) => {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen) + "...";
};

/**
 * 平台预览组件
 *
 * 渲染所有平台的卡片预览，以网格布局排列。
 * 每张卡片都模拟了对应平台的真实链接预览 UI。
 */
const PlatformPreview: FC<PlatformPreviewProps> = ({ config }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {platforms.map((platform) => (
        <PlatformCard
          key={platform.id}
          platform={platform}
          config={config}
        />
      ))}
    </div>
  );
};

/**
 * 单个平台卡片的属性接口
 */
interface PlatformCardProps {
  platform: PlatformCard;
  config: OGImageConfig;
}

/**
 * 单个平台预览卡片组件
 *
 * 根据平台类型渲染不同风格的预览卡片。
 * 每种卡片都尽量还原平台真实的链接预览样式。
 */
const PlatformCard: FC<PlatformCardProps> = ({ platform, config }) => {
  // 根据平台 ID 渲染不同风格的卡片
  switch (platform.id) {
    case "twitter":
      return <TwitterCard platform={platform} config={config} />;
    case "facebook":
      return <FacebookCard platform={platform} config={config} />;
    case "linkedin":
      return <LinkedInCard platform={platform} config={config} />;
    case "slack":
      return <SlackCard platform={platform} config={config} />;
    case "discord":
      return <DiscordCard platform={platform} config={config} />;
    default:
      return null;
  }
};

/**
 * Twitter/X 卡片预览
 *
 * 模拟 Twitter 的 summary_large_image 卡片格式：
 * - 大图片区域（16:9 比例）
 * - 图片下方显示域名、标题和描述
 * - 底部有小锁图标表示 HTTPS
 */
const TwitterCard: FC<PlatformCardProps> = ({ config }) => (
  <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
    {/* 平台标签 */}
    <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2 dark:border-gray-700">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white">
        𝕏
      </div>
      <span className="text-xs font-medium text-gray-500">Twitter / X</span>
    </div>
    {/* 卡片内容 */}
    <div className="p-3">
      <div className="overflow-hidden rounded-xl border border-gray-200">
        {/* 图片预览区域 */}
        <div
          className="flex h-32 items-center justify-center"
          style={{
            background: config.backgroundColor.startsWith("linear")
              ? "linear-gradient(135deg, #667eea, #764ba2)"
              : config.backgroundColor,
          }}
        >
          <span
            className="max-w-[80%] text-center text-lg font-bold leading-tight"
            style={{ color: config.textColor }}
          >
            {truncate(config.title, 50)}
          </span>
        </div>
        {/* 文字信息区域 */}
        <div className="bg-white p-3 dark:bg-gray-800">
          <p className="text-[11px] text-gray-400">example.com</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {truncate(config.title, 60)}
          </p>
          <p className="mt-0.5 text-xs text-gray-500 line-clamp-2">
            {truncate(config.description, 100)}
          </p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Facebook 卡片预览
 *
 * 模拟 Facebook 的链接分享预览：
 * - 图片占大部分面积
 * - 底部灰色背景区域显示网站名、标题和描述
 */
const FacebookCard: FC<PlatformCardProps> = ({ config }) => (
  <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
    {/* 平台标签 */}
    <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2 dark:border-gray-700">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-[10px] font-bold text-white">
        f
      </div>
      <span className="text-xs font-medium text-gray-500">Facebook</span>
    </div>
    {/* 卡片内容 */}
    <div className="p-3">
      <div className="overflow-hidden rounded-lg border border-gray-200">
        {/* 图片预览区域 */}
        <div
          className="flex h-32 items-center justify-center"
          style={{
            background: config.backgroundColor.startsWith("linear")
              ? "linear-gradient(135deg, #667eea, #764ba2)"
              : config.backgroundColor,
          }}
        >
          <span
            className="max-w-[80%] text-center text-lg font-bold leading-tight"
            style={{ color: config.textColor }}
          >
            {truncate(config.title, 50)}
          </span>
        </div>
        {/* Facebook 风格的底部信息区 - 灰色背景 */}
        <div className=" bg-[#f0f2f5] p-3 dark:bg-gray-700">
          <p className="text-[11px] uppercase text-gray-400">EXAMPLE.COM</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {truncate(config.title, 60)}
          </p>
          <p className="mt-0.5 text-xs text-gray-500 line-clamp-2">
            {truncate(config.description, 100)}
          </p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * LinkedIn 卡片预览
 *
 * 模拟 LinkedIn 的帖子链接预览：
 * - 专业的卡片布局
 * - 图片上方显示，下方是标题和域名
 */
const LinkedInCard: FC<PlatformCardProps> = ({ config }) => (
  <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
    {/* 平台标签 */}
    <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2 dark:border-gray-700">
      <div className="flex h-5 w-5 items-center justify-center rounded bg-[#0a66c2] text-[9px] font-bold text-white">
        in
      </div>
      <span className="text-xs font-medium text-gray-500">LinkedIn</span>
    </div>
    {/* 卡片内容 */}
    <div className="p-3">
      <div className="overflow-hidden rounded-md border border-gray-200">
        {/* 图片预览区域 */}
        <div
          className="flex h-32 items-center justify-center"
          style={{
            background: config.backgroundColor.startsWith("linear")
              ? "linear-gradient(135deg, #667eea, #764ba2)"
              : config.backgroundColor,
          }}
        >
          <span
            className="max-w-[80%] text-center text-lg font-bold leading-tight"
            style={{ color: config.textColor }}
          >
            {truncate(config.title, 50)}
          </span>
        </div>
        {/* LinkedIn 底部信息 */}
        <div className="bg-white p-3 dark:bg-gray-800">
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {truncate(config.title, 60)}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">example.com · {truncate(config.description, 80)}</p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Slack 卡片预览
 *
 * 模拟 Slack 的链接展开（unfurl）样式：
 * - 紧凑的横向布局
 * - 左侧小缩略图，右侧标题和描述
 * - 域名和 favicon 显示在顶部
 */
const SlackCard: FC<PlatformCardProps> = ({ config }) => (
  <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
    {/* 平台标签 */}
    <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2 dark:border-gray-700">
      <div className="flex h-5 w-5 items-center justify-center rounded bg-[#4a154b] text-[10px] font-bold text-white">
        S
      </div>
      <span className="text-xs font-medium text-gray-500">Slack</span>
    </div>
    {/* 卡片内容 */}
    <div className="p-3">
      <div className="flex gap-3 rounded-md border border-gray-200 p-2.5">
        {/* 左侧缩略图 */}
        <div
          className="h-20 w-20 flex-shrink-0 rounded-md"
          style={{
            background: config.backgroundColor.startsWith("linear")
              ? "linear-gradient(135deg, #667eea, #764ba2)"
              : config.backgroundColor,
          }}
        />
        {/* 右侧文字信息 */}
        <div className="min-w-0 flex-1">
          <p className="text-xs text-gray-400">example.com</p>
          <p className="text-sm font-semibold text-gray-900 line-clamp-1 dark:text-gray-100">
            {truncate(config.title, 40)}
          </p>
          <p className="mt-0.5 text-xs text-gray-500 line-clamp-2">
            {truncate(config.description, 80)}
          </p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Discord 卡片预览
 *
 * 模拟 Discord 的嵌入（embed）卡片：
 * - 深色背景
 * - 左侧有彩色竖条（embed 条）
 * - 显示站点名称、标题、描述和缩略图
 */
const DiscordCard: FC<PlatformCardProps> = ({ config }) => (
  <div className="overflow-hidden rounded-xl border border-gray-700 bg-[#313338]">
    {/* 平台标签 */}
    <div className="flex items-center gap-2 border-b border-gray-600 px-3 py-2">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5865f2] text-[10px] font-bold text-white">
        D
      </div>
      <span className="text-xs font-medium text-gray-400">Discord</span>
    </div>
    {/* 卡片内容 */}
    <div className="p-3">
      <div className="flex overflow-hidden rounded-l-md border-l-4 bg-[#2b2d31]"
        style={{ borderLeftColor: config.accentColor }}
      >
        <div className="flex-1 p-3">
          {/* 站点名称 */}
          <p className="text-xs font-medium text-blue-400">Example Site</p>
          {/* 标题 - 可点击的蓝色文字 */}
          <p className="mt-1 text-sm font-semibold text-blue-400">
            {truncate(config.title, 50)}
          </p>
          {/* 描述 */}
          <p className="mt-1 text-xs text-gray-400 line-clamp-2">
            {truncate(config.description, 100)}
          </p>
        </div>
        {/* 右侧缩略图 */}
        <div
          className="h-24 w-24 flex-shrink-0 rounded-r"
          style={{
            background: config.backgroundColor.startsWith("linear")
              ? "linear-gradient(135deg, #667eea, #764ba2)"
              : config.backgroundColor,
          }}
        />
      </div>
    </div>
  </div>
);

export default PlatformPreview;
