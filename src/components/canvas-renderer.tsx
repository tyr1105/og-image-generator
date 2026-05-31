/**
 * OG Image Generator - Canvas 渲染器组件
 *
 * 这是整个应用的核心组件，使用 HTML5 Canvas 2D API 实时绘制 OG 预览图片。
 * 支持标准 OG 图片尺寸（1200x630px），并根据模板类型应用不同的渲染逻辑。
 *
 * 主要功能：
 * - 实时渲染：配置变化时自动重绘 Canvas
 * - 自动文字排版：标题自动缩放和换行
 * - 多模板支持：每种模板有独特的绘制逻辑
 * - 导出功能：支持下载为 PNG 图片
 * - 作者信息渲染：头像（圆形裁剪）+ 名称
 * - 徽章和 Logo 渲染
 */

"use client";

import { useEffect, useRef, useCallback } from "react";
import type { OGImageConfig } from "@/lib/types";

/** Canvas 组件的属性接口 */
interface CanvasRendererProps {
  /** OG 图片的完整配置 */
  config: OGImageConfig;
}

/**
 * 标准 OG 图片尺寸
 * 1200x630 是 Open Graph 协议推荐的标准尺寸
 */
const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 630;

/**
 * Canvas 渲染器组件
 *
 * 接收 OGImageConfig 配置，在 Canvas 上实时绘制预览图，
 * 并提供下载 PNG 功能。
 */
export default function CanvasRenderer({ config }: CanvasRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /**
   * 绘制圆角矩形路径
   *
   * Canvas 2D API 没有原生的圆角矩形方法（部分浏览器支持 roundRect），
   * 所以我们手动用 arc 和 lineTo 组合绘制。
   *
   * @param ctx - Canvas 2D 上下文
   * @param x - 左上角 X 坐标
   * @param y - 左上角 Y 坐标
   * @param w - 宽度
   * @param h - 高度
   * @param r - 圆角半径
   */
  const drawRoundedRect = useCallback(
    (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.arcTo(x + w, y, x + w, y + r, r);
      ctx.lineTo(x + w, y + h - r);
      ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
      ctx.lineTo(x + r, y + h);
      ctx.arcTo(x, y + h, x, y + h - r, r);
      ctx.lineTo(x, y + r);
      ctx.arcTo(x, y, x + r, y, r);
      ctx.closePath();
    },
    []
  );

  /**
   * 文字自动换行绘制
   *
   * 逐字符计算宽度，在到达最大宽度时自动换行。
   * 同时支持手动换行（\n）。
   * 返回实际绘制占用的总高度，便于后续元素的定位。
   *
   * @param ctx - Canvas 2D 上下文
   * @param text - 要绘制的文字
   * @param x - 起始 X 坐标
   * @param y - 起始 Y 坐标
   * @param maxWidth - 每行最大宽度
   * @param lineHeight - 行高
   * @returns 绘制的总高度（行数 × 行高）
   */
  const wrapText = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      maxWidth: number,
      lineHeight: number
    ): number => {
      // 先按手动换行符拆分
      const manualLines = text.split("\n");
      const allLines: string[] = [];

      // 对每一段进行自动换行
      for (const line of manualLines) {
        let currentLine = "";
        for (let i = 0; i < line.length; i++) {
          const testLine = currentLine + line[i];
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && currentLine !== "") {
            allLines.push(currentLine);
            currentLine = line[i];
          } else {
            currentLine = testLine;
          }
        }
        allLines.push(currentLine);
      }

      // 逐行绘制文字
      for (let i = 0; i < allLines.length; i++) {
        ctx.fillText(allLines[i], x, y + i * lineHeight);
      }

      return allLines.length * lineHeight;
    },
    []
  );

  /**
   * 绘制渐变背景
   *
   * 从配置的 backgroundColor 字符串中解析渐变参数，
   * 支持线性渐变（linear-gradient）格式。
   * 如果不是渐变格式，则作为纯色处理。
   *
   * @param ctx - Canvas 2D 上下文
   * @param bgStr - 背景颜色字符串，支持 CSS 渐变语法
   */
  const drawGradientBg = useCallback(
    (ctx: CanvasRenderingContext2D, bgStr: string) => {
      // 检测是否为线性渐变格式
      if (bgStr.startsWith("linear-gradient")) {
        // 解析渐变参数：linear-gradient(135deg, #color1 0%, #color2 100%)
        const colorMatches = bgStr.match(/#[a-fA-F0-9]{6}|#[a-fA-F0-9]{3}|\b[a-zA-Z]+\([^)]+\)/g);
        if (colorMatches && colorMatches.length >= 2) {
          const gradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
          gradient.addColorStop(0, colorMatches[0]);
          gradient.addColorStop(1, colorMatches[colorMatches.length - 1]);
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
          return;
        }
      }
      // 纯色背景
      ctx.fillStyle = bgStr;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    },
    []
  );

  /**
   * 主绘制函数
   *
   * 根据当前模板 ID，调用对应的绘制逻辑。
   * 每种模板都有独特的视觉风格和布局。
   */
  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 清空画布，准备重绘
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // 设置文字渲染优化 - 提升文字清晰度
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // 根据模板类型分发到对应的绘制函数
    switch (config.templateId) {
      case "minimal":
        drawMinimalTemplate(ctx);
        break;
      case "gradient":
        drawGradientTemplate(ctx);
        break;
      case "dark":
        drawDarkTemplate(ctx);
        break;
      case "glassmorphism":
        drawGlassmorphismTemplate(ctx);
        break;
      case "developer":
        drawDeveloperTemplate(ctx);
        break;
      case "magazine":
        drawMagazineTemplate(ctx);
        break;
      default:
        drawMinimalTemplate(ctx);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  /**
   * 模板1：极简风格
   *
   * 白色/浅色背景，大标题居中，简洁的线条装饰，
   * 底部作者信息，整体优雅清爽。
   */
  const drawMinimalTemplate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // 绘制纯色背景
      ctx.fillStyle = config.backgroundColor;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // 在左侧绘制一条装饰性强调色竖线
      ctx.fillStyle = config.accentColor;
      ctx.fillRect(80, 80, 6, CANVAS_HEIGHT - 160);

      // 绘制徽章（如果启用）
      if (config.showBadge && config.badgeText) {
        ctx.fillStyle = config.accentColor;
        ctx.font = `bold 24px ${config.fontFamily}`;
        ctx.textAlign = "left";
        const badgeWidth = ctx.measureText(config.badgeText).width + 40;
        drawRoundedRect(ctx, 120, 100, badgeWidth, 42, 21);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.fillText(config.badgeText, 140, 128);
      }

      // 绘制主标题 - 自动计算字号以适配内容长度
      const titleSize = Math.min(72, Math.max(36, 1200 / config.title.length));
      ctx.fillStyle = config.textColor;
      ctx.font = `bold ${titleSize}px ${config.fontFamily}`;
      ctx.textAlign = "left";
      const titleY = config.showBadge ? 200 : 180;
      const titleHeight = wrapText(ctx, config.title, 120, titleY, 960, titleSize * 1.3);

      // 绘制描述文字
      ctx.fillStyle = config.textColor + "aa"; // 带透明度的文字色
      ctx.font = `28px ${config.fontFamily}`;
      const descY = titleY + titleHeight + 30;
      wrapText(ctx, config.description, 120, descY, 960, 40);

      // 绘制作者信息区域
      drawAuthorInfo(ctx, CANVAS_HEIGHT - 100, 120);

      // 绘制 Logo（如果有）
      if (config.logoUrl) {
        drawLogoFromUrl(ctx, config.logoUrl, CANVAS_WIDTH - 150, 90, 60, 60);
      }
    },
    [config, drawRoundedRect, wrapText]
  );

  /**
   * 模板2：渐变风格
   *
   * 蓝紫色渐变背景，白色文字，底部有一条金色装饰线，
   * 整体现代感强烈。
   */
  const drawGradientTemplate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // 绘制渐变背景
      drawGradientBg(ctx, config.backgroundColor);

      // 添加半透明几何装饰元素 - 增加层次感
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.beginPath();
      ctx.arc(900, 200, 300, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(1050, 450, 200, 0, Math.PI * 2);
      ctx.fill();

      // 绘制徽章
      if (config.showBadge && config.badgeText) {
        ctx.fillStyle = config.accentColor;
        ctx.font = `bold 24px ${config.fontFamily}`;
        ctx.textAlign = "center";
        const badgeWidth = ctx.measureText(config.badgeText).width + 40;
        drawRoundedRect(ctx, 600 - badgeWidth / 2, 100, badgeWidth, 42, 21);
        ctx.fill();
        ctx.fillStyle = "#000000";
        ctx.fillText(config.badgeText, 600, 128);
      }

      // 绘制主标题 - 居中布局
      const titleSize = Math.min(72, Math.max(36, 1200 / config.title.length));
      ctx.fillStyle = config.textColor;
      ctx.font = `bold ${titleSize}px ${config.fontFamily}`;
      ctx.textAlign = "center";
      const titleY = config.showBadge ? 200 : 170;
      const titleHeight = wrapText(ctx, config.title, 600, titleY, 900, titleSize * 1.3);

      // 绘制金色装饰线
      ctx.fillStyle = config.accentColor;
      ctx.fillRect(500, titleY + titleHeight + 20, 200, 4);

      // 绘制描述文字
      ctx.fillStyle = config.textColor + "dd";
      ctx.font = `28px ${config.fontFamily}`;
      ctx.textAlign = "center";
      wrapText(ctx, config.description, 600, titleY + titleHeight + 65, 900, 40);

      // 绘制作者信息 - 居中
      drawAuthorInfo(ctx, CANVAS_HEIGHT - 80, 600, true);
    },
    [config, drawGradientBg, drawRoundedRect, wrapText]
  );

  /**
   * 模板3：暗黑风格
   *
   * 深色背景，鲜艳的强调色（默认青色）作为装饰，
   * 边框和几何元素增加科技感。
   */
  const drawDarkTemplate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // 绘制深色背景
      ctx.fillStyle = config.backgroundColor;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // 绘制强调色边框装饰
      ctx.strokeStyle = config.accentColor + "40"; // 半透明边框
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 40, 40, CANVAS_WIDTH - 80, CANVAS_HEIGHT - 80, 16);
      ctx.stroke();

      // 绘制左上角和右下角的装饰方块
      ctx.fillStyle = config.accentColor;
      ctx.fillRect(60, 60, 8, 8);
      ctx.fillRect(CANVAS_WIDTH - 68, CANVAS_HEIGHT - 68, 8, 8);

      // 绘制底部装饰线
      ctx.fillStyle = config.accentColor + "60";
      ctx.fillRect(80, CANVAS_HEIGHT - 120, CANVAS_WIDTH - 160, 1);

      // 绘制徽章
      if (config.showBadge && config.badgeText) {
        ctx.fillStyle = config.accentColor;
        ctx.font = `bold 22px ${config.fontFamily}`;
        ctx.textAlign = "left";
        const badgeWidth = ctx.measureText(config.badgeText).width + 32;
        drawRoundedRect(ctx, 100, 90, badgeWidth, 38, 19);
        ctx.fill();
        ctx.fillStyle = "#000000";
        ctx.fillText(config.badgeText, 116, 115);
      }

      // 绘制主标题
      const titleSize = Math.min(72, Math.max(36, 1200 / config.title.length));
      ctx.fillStyle = config.textColor;
      ctx.font = `bold ${titleSize}px ${config.fontFamily}`;
      ctx.textAlign = "left";
      const titleY = config.showBadge ? 200 : 160;
      const titleHeight = wrapText(ctx, config.title, 100, titleY, 1000, titleSize * 1.3);

      // 绘制描述文字
      ctx.fillStyle = config.textColor + "99";
      ctx.font = `26px ${config.fontFamily}`;
      wrapText(ctx, config.description, 100, titleY + titleHeight + 25, 1000, 38);

      // 绘制作者信息
      drawAuthorInfo(ctx, CANVAS_HEIGHT - 95, 100);

      // 绘制 Logo
      if (config.logoUrl) {
        drawLogoFromUrl(ctx, config.logoUrl, CANVAS_WIDTH - 140, 70, 50, 50);
      }
    },
    [config, drawRoundedRect, wrapText]
  );

  /**
   * 模板4：毛玻璃风格
   *
   * 渐变背景上叠加一个半透明毛玻璃效果的面板，
   * 内容绘制在面板上，营造 2026 流行的玻璃拟态效果。
   */
  const drawGlassmorphismTemplate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // 绘制渐变背景
      drawGradientBg(ctx, config.backgroundColor);

      // 绘制装饰性半透明圆形 - 增加背景层次
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      ctx.beginPath();
      ctx.arc(200, 150, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(1000, 500, 150, 0, Math.PI * 2);
      ctx.fill();

      // 绘制毛玻璃效果面板
      // 使用半透明白色模拟毛玻璃
      ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
      drawRoundedRect(ctx, 80, 60, CANVAS_WIDTH - 160, CANVAS_HEIGHT - 120, 24);
      ctx.fill();

      // 毛玻璃边框
      ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 80, 60, CANVAS_WIDTH - 160, CANVAS_HEIGHT - 120, 24);
      ctx.stroke();

      // 绘制徽章
      if (config.showBadge && config.badgeText) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
        ctx.font = `bold 24px ${config.fontFamily}`;
        ctx.textAlign = "center";
        const badgeWidth = ctx.measureText(config.badgeText).width + 40;
        drawRoundedRect(ctx, 600 - badgeWidth / 2, 100, badgeWidth, 42, 21);
        ctx.fill();
        ctx.fillStyle = config.textColor;
        ctx.fillText(config.badgeText, 600, 128);
      }

      // 绘制主标题 - 居中
      const titleSize = Math.min(72, Math.max(36, 1200 / config.title.length));
      ctx.fillStyle = config.textColor;
      ctx.font = `bold ${titleSize}px ${config.fontFamily}`;
      ctx.textAlign = "center";
      const titleY = config.showBadge ? 200 : 170;
      const titleHeight = wrapText(ctx, config.title, 600, titleY, 850, titleSize * 1.3);

      // 描述文字
      ctx.fillStyle = config.textColor + "cc";
      ctx.font = `28px ${config.fontFamily}`;
      wrapText(ctx, config.description, 600, titleY + titleHeight + 30, 850, 40);

      // 作者信息 - 居中
      drawAuthorInfo(ctx, CANVAS_HEIGHT - 95, 600, true);
    },
    [config, drawGradientBg, drawRoundedRect, wrapText]
  );

  /**
   * 模板5：开发者风格
   *
   * 模拟代码编辑器的界面，有标题栏（带红黄绿圆点）、
   * 行号、等宽字体，标题和描述像代码一样展示。
   */
  const drawDeveloperTemplate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // 编辑器背景色
      ctx.fillStyle = config.backgroundColor;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // 绘制编辑器标题栏
      ctx.fillStyle = "#2d2d2d";
      ctx.fillRect(0, 0, CANVAS_WIDTH, 50);

      // 标题栏的三个圆点（红、黄、绿 - 模拟 macOS 窗口按钮）
      ctx.fillStyle = "#ff5f57";
      ctx.beginPath();
      ctx.arc(30, 25, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#febc2e";
      ctx.beginPath();
      ctx.arc(55, 25, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#28c840";
      ctx.beginPath();
      ctx.arc(80, 25, 8, 0, Math.PI * 2);
      ctx.fill();

      // 标题栏文件名
      ctx.fillStyle = "#888888";
      ctx.font = `16px ${config.fontFamily}`;
      ctx.textAlign = "center";
      ctx.fillText("og-image.tsx", CANVAS_WIDTH / 2, 30);

      // 绘制行号区域背景
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(0, 50, 60, CANVAS_HEIGHT - 50);

      // 绘制行号
      ctx.fillStyle = "#555555";
      ctx.font = `20px ${config.fontFamily}`;
      ctx.textAlign = "right";
      for (let i = 1; i <= 20; i++) {
        ctx.fillText(String(i), 50, 85 + (i - 1) * 28);
      }

      // 绘制徽章（用注释风格展示）
      if (config.showBadge && config.badgeText) {
        ctx.fillStyle = config.accentColor;
        ctx.font = `22px ${config.fontFamily}`;
        ctx.textAlign = "left";
        ctx.fillText(`// ${config.badgeText}`, 80, 100);
      }

      // 绘制标题（像代码变量声明一样）
      const titleLine = config.showBadge ? 3 : 1;
      ctx.fillStyle = config.accentColor; // 语法高亮色 - 关键字颜色
      ctx.font = `bold 48px ${config.fontFamily}`;
      ctx.textAlign = "left";
      ctx.fillText("const", 80, 85 + titleLine * 28);

      ctx.fillStyle = config.textColor;
      ctx.fillText(" title", 80 + ctx.measureText("const ").width, 85 + titleLine * 28);

      // 绘制实际标题内容（字符串值风格）
      const titleSize = Math.min(56, Math.max(32, 800 / config.title.length));
      ctx.fillStyle = "#ce9178"; // 字符串颜色（VS Code 暗色主题的橙色字符串）
      ctx.font = `${titleSize}px ${config.fontFamily}`;
      const titleStartY = 85 + (titleLine + 2) * 28;
      const titleHeight = wrapText(ctx, `"${config.title}"`, 100, titleStartY, 1000, titleSize * 1.2);

      // 绘制描述（注释风格）
      ctx.fillStyle = "#6a9955"; // 注释绿色
      ctx.font = `24px ${config.fontFamily}`;
      wrapText(ctx, `// ${config.description}`, 80, titleStartY + titleHeight + 30, 1000, 36);

      // 绘制作者信息
      drawAuthorInfo(ctx, CANVAS_HEIGHT - 60, 80);
    },
    [config, wrapText]
  );

  /**
   * 模板6：杂志风格
   *
   * 大胆的排版设计，超大标题文字，强调色块作为视觉焦点，
   * 底部有细线分隔和作者信息。
   */
  const drawMagazineTemplate = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // 绘制背景
      ctx.fillStyle = config.backgroundColor;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // 绘制顶部强调色块条
      ctx.fillStyle = config.accentColor;
      ctx.fillRect(0, 0, CANVAS_WIDTH, 12);

      // 绘制右侧装饰大色块
      ctx.fillStyle = config.accentColor + "15"; // 非常淡的强调色
      ctx.fillRect(CANVAS_WIDTH - 400, 80, 350, CANVAS_HEIGHT - 160);

      // 绘制徽章
      if (config.showBadge && config.badgeText) {
        ctx.fillStyle = config.accentColor;
        ctx.font = `bold 28px ${config.fontFamily}`;
        ctx.textAlign = "left";
        const badgeWidth = ctx.measureText(config.badgeText).width + 48;
        drawRoundedRect(ctx, 80, 60, badgeWidth, 48, 0); // 直角矩形 - 杂志风格
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.fillText(config.badgeText, 104, 94);
      }

      // 绘制超大标题 - 杂志风格的核心
      const titleSize = Math.min(96, Math.max(48, 1400 / config.title.length));
      ctx.fillStyle = config.textColor;
      ctx.font = `900 ${titleSize}px ${config.fontFamily}`; // 900 = 超粗体
      ctx.textAlign = "left";
      const titleY = config.showBadge ? 170 : 120;
      const titleHeight = wrapText(ctx, config.title.toUpperCase(), 80, titleY, 1000, titleSize * 1.1);

      // 绘制描述文字 - 使用强调色作为文字颜色
      ctx.fillStyle = config.textColor + "bb";
      ctx.font = `italic 28px ${config.fontFamily}`; // 斜体 - 杂志风格
      wrapText(ctx, config.description, 80, titleY + titleHeight + 40, 1000, 42);

      // 绘制底部细线分隔
      ctx.fillStyle = config.accentColor;
      ctx.fillRect(80, CANVAS_HEIGHT - 130, 200, 3);

      // 绘制作者信息
      drawAuthorInfo(ctx, CANVAS_HEIGHT - 85, 80);
    },
    [config, drawRoundedRect, wrapText]
  );

  /**
   * 绘制作者信息
   *
   * 在指定位置绘制作者头像（圆形裁剪）和作者名称。
   * 头像优先从 URL 加载，加载失败则显示彩色占位符。
   *
   * @param ctx - Canvas 2D 上下文
   * @param y - Y 坐标（垂直居中于此位置）
   * @param x - X 坐标（左对齐）或中心 X 坐标（居中模式）
   * @param centered - 是否居中对齐，默认 false（左对齐）
   */
  const drawAuthorInfo = useCallback(
    (ctx: CanvasRenderingContext2D, y: number, x: number, centered = false) => {
      if (!config.authorName) return;

      const avatarSize = 40; // 头像直径
      const nameGap = 16; // 头像与名称之间的间距

      // 计算名称文字的宽度
      ctx.font = `24px ${config.fontFamily}`;
      const nameWidth = ctx.measureText(config.authorName).width;
      const totalWidth = avatarSize + nameGap + nameWidth;

      // 根据对齐方式计算起始 X 坐标
      let startX = x;
      if (centered) {
        startX = x - totalWidth / 2;
      }

      // 绘制头像
      if (config.authorAvatarUrl) {
        // 尝试从 URL 加载头像图片
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = config.authorAvatarUrl;
        img.onload = () => {
          // 圆形裁剪绘制头像
          ctx.save();
          ctx.beginPath();
          ctx.arc(startX + avatarSize / 2, y - avatarSize / 4, avatarSize / 2, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(img, startX, y - avatarSize / 2 - avatarSize / 4, avatarSize, avatarSize);
          ctx.restore();
        };
        // 加载失败时显示占位符 - 用强调色圆形
        img.onerror = () => {
          ctx.fillStyle = config.accentColor;
          ctx.beginPath();
          ctx.arc(startX + avatarSize / 2, y - avatarSize / 4, avatarSize / 2, 0, Math.PI * 2);
          ctx.fill();
          // 占位符中显示首字母
          ctx.fillStyle = "#ffffff";
          ctx.font = `bold 20px ${config.fontFamily}`;
          ctx.textAlign = "center";
          ctx.fillText(
            config.authorName.charAt(0).toUpperCase(),
            startX + avatarSize / 2,
            y + 2
          );
          ctx.textAlign = "left";
        };
      } else {
        // 没有头像 URL 时显示首字母圆形
        ctx.fillStyle = config.accentColor;
        ctx.beginPath();
        ctx.arc(startX + avatarSize / 2, y - avatarSize / 4, avatarSize / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = `bold 20px ${config.fontFamily}`;
        ctx.textAlign = "center";
        ctx.fillText(
          config.authorName.charAt(0).toUpperCase(),
          startX + avatarSize / 2,
          y + 2
        );
        ctx.textAlign = "left";
      }

      // 绘制作者名称文字
      ctx.fillStyle = config.textColor;
      ctx.font = `24px ${config.fontFamily}`;
      ctx.textAlign = centered ? "center" : "left";
      ctx.fillText(config.authorName, startX + avatarSize + nameGap, y);
      ctx.textAlign = "left";
    },
    [config]
  );

  /**
   * 从 URL 绘制 Logo
   *
   * 在指定位置绘制一个带圆角的 Logo 图片。
   * 如果加载失败则不显示（静默处理）。
   *
   * @param ctx - Canvas 2D 上下文
   * @param url - Logo 图片 URL
   * @param x - 左上角 X 坐标
   * @param y - 左上角 Y 坐标
   * @param w - 宽度
   * @param h - 高度
   */
  const drawLogoFromUrl = useCallback(
    (ctx: CanvasRenderingContext2D, url: string, x: number, y: number, w: number, h: number) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = url;
      img.onload = () => {
        ctx.save();
        // 用圆角矩形裁剪
        drawRoundedRect(ctx, x, y, w, h, 8);
        ctx.clip();
        ctx.drawImage(img, x, y, w, h);
        ctx.restore();
      };
    },
    [drawRoundedRect]
  );

  /**
   * 下载 PNG 图片
   *
   * 使用 canvas.toBlob() 将当前画布内容转换为 PNG 格式，
   * 然后创建一个临时下载链接触发浏览器下载。
   */
  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `og-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, "image/png");
  }, []);

  // 当配置变化时重新绘制画布
  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* 画布容器 - 带阴影和圆角 */}
      <div className="relative w-full overflow-hidden rounded-xl border border-gray-200 shadow-lg dark:border-gray-700">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="h-auto w-full"
        />
      </div>

      {/* 操作按钮区域 */}
      <div className="flex gap-3">
        <button
          onClick={handleDownload}
          className="rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white transition-all hover:bg-indigo-700 hover:shadow-lg active:scale-95"
        >
          📥 下载 PNG
        </button>
        <span className="flex items-center text-sm text-gray-400">
          {CANVAS_WIDTH} × {CANVAS_HEIGHT}px
        </span>
      </div>
    </div>
  );
}
