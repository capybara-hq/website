import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "../styles/base.css";
import "../styles/header.css";
import "../styles/hero.css";
import "../styles/demo.css";
import "../styles/highlights.css";
import "../styles/architecture.css";
import "../styles/plugins.css";
import "../styles/downloads.css";
import "../styles/selfhost.css";
import "../styles/footer.css";

const title = "Capybara · Open-source enterprise AI agent platform";
const description =
  "Build and share AI agents with your company’s tools and models. Set approval policies, inspect run history, and self-host Capybara.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.capybarahq.com"),
  title,
  description,
  alternates: { canonical: "https://www.capybarahq.com/" },
  openGraph: {
    title,
    description,
    locale: "en_US",
    url: "https://www.capybarahq.com/",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Applies the stored theme before the first paint; no stored choice means follow the system.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
