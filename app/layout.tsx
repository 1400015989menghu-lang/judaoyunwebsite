import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://judao.ai"),
  title: {
    template: "%s | 聚道云 AI",
    default: "聚道云 AI - 企业级 AI 数字员工平台",
  },
  description:
    "聚道云 AI 是一站式企业级 AI 数字员工平台，集智能对话、工作流编排、知识库管理、技能生态于一体，帮助企业零代码快速构建和管理 AI 数字员工团队。",
  keywords: [
    "AI数字员工",
    "企业AI平台",
    "智能对话",
    "工作流自动化",
    "知识库",
    "AI技能",
    "聚道云",
  ],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "聚道云 AI",
    title: "聚道云 AI - 企业级 AI 数字员工平台",
    description:
      "让 AI 成为你的超级员工。一站式数字员工平台，655+ 技能生态，可视化工作流，企业级管理。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
