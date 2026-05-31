/**
 * OG Image Generator - 类型定义文件
 *
 * 定义了整个应用中使用的所有 TypeScript 类型。
 * OGImageConfig 是核心配置类型，包含了生成 OG 图片所需的所有参数。
 */

/**
 * OG 图片配置类型
 *
 * 每个字段都控制着最终生成图片的不同方面：
 * - 文字内容：标题、描述、作者信息
 * - 视觉样式：颜色、字体、模板
 * - 额外元素：徽章、Logo
 */
export interface OGImageConfig {
  /** 主标题文字 - 图片中最大最突出的文字，会自动换行和缩放 */
  title: string;

  /** 副标题/描述文字 - 标题下方的说明性文字 */
  description: string;

  /** 作者名称 - 显示在图片底部或指定位置 */
  authorName: string;

  /** 作者头像 URL - 显示为圆形头像，与作者名称并排 */
  authorAvatarUrl: string;

  /** 背景色 - 支持任意 CSS 颜色值（hex, rgb, rgba 等） */
  backgroundColor: string;

  /** 文字颜色 - 主要用于标题和描述文字 */
  textColor: string;

  /** 强调色 - 用于装饰元素、徽章、边框等 */
  accentColor: string;

  /** 字体族 - 用于渲染文字的字体名称 */
  fontFamily: string;

  /** 模板 ID - 引用 templates.ts 中定义的模板标识符 */
  templateId: string;

  /** 是否显示徽章 - 控制徽章元素的可见性 */
  showBadge: boolean;

  /** 徽章文字 - 徽章中显示的内容，如 "NEW"、"PRO" 等 */
  badgeText: string;

  /** Logo 图片 URL - 显示在图片指定位置的 Logo */
  logoUrl: string;
}

/**
 * 模板定义类型
 *
 * 每个模板都有一套完整的渲染配置，
 * 包括绘制函数和元数据信息
 */
export interface OGTemplate {
  /** 模板唯一标识符 */
  id: string;

  /** 模板显示名称 */
  name: string;

  /** 模板简短描述 */
  description: string;

  /** 模板缩略图的预览颜色（用于模板选择器） */
  previewColors: string[];

  /** 默认配置 - 当用户选择此模板时应用的默认值 */
  defaults: Partial<OGImageConfig>;
}

/**
 * 平台预览类型
 *
 * 定义了不同社交媒体平台的预览卡片信息
 */
export interface PlatformPreview {
  /** 平台唯一标识 */
  id: string;

  /** 平台显示名称 */
  name: string;

  /** 平台图标（使用 emoji 简化） */
  icon: string;

  /** 平台卡片背景色 */
  cardBg: string;

  /** 平台域名文字颜色 */
  domainColor: string;
}

/**
 * 字体选项类型
 *
 * 用于字体选择下拉框的选项
 */
export interface FontOption {
  /** 字体族 CSS 值 */
  value: string;

  /** 显示给用户的字体名称 */
  label: string;

  /** 字体分类（serif / sans-serif / monospace） */
  category: "serif" | "sans-serif" | "monospace";
}
