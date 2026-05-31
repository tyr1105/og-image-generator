/**
 * OG Image Generator - 生成器页面
 *
 * 这是一个简单的包装页面，将 OGEditor 组件作为客户端组件引入。
 *
 * 为什么需要包装层？
 * - Next.js App Router 中，页面默认是服务端组件
 * - OGEditor 包含状态管理（useState），必须是客户端组件
 * - 通过在这个文件中导入并渲染 OGEditor，实现了客户端组件的按需加载
 * - 未来可以在这里添加 Suspense 边界、loading 状态等
 */

import OGEditor from "@/components/og-editor";

/**
 * 生成器页面组件
 *
 * 直接渲染 OGEditor 客户端组件，
 * 所有编辑逻辑都在 OGEditor 中处理。
 */
export default function GeneratePage() {
  return <OGEditor />;
}
