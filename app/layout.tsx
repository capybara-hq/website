import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.capybarahq.com"),
  title: "Capybara · 开源企业智能体平台",
  description: "开源、可自托管的企业智能体平台。员工共建智能体、技能和模板，管理员配置审批并查看审计记录。",
  alternates: { canonical: "https://www.capybarahq.com/" },
  openGraph: {
    title: "Capybara · Open-source enterprise AI agent platform",
    description: "Build and share agents with company tools, approval policies and audit trails. Run Capybara on your infrastructure.",
    url: "https://www.capybarahq.com/",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Applies the stored theme before the first paint; no stored choice means follow the system.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
