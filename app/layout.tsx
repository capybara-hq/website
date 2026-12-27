import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../styles/base.css";
import "../styles/header.css";
import "../styles/hero.css";
import "../styles/plugins.css";
import "../styles/downloads.css";
import "../styles/selfhost.css";
import "../styles/footer.css";
import "../styles/valley.css";
import "../styles/workspace.css";
import "../styles/details.css";

const title = "Capybara · Open-source enterprise AI agent platform";
const description =
  "Connect local Claude Code and Codex sessions, run AI agents on your infrastructure and share skills with your team. Open source under Apache 2.0.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.capybarahq.com"),
  title,
  description,
  alternates: { canonical: "https://www.capybarahq.com/" },
  openGraph: {
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "/social.png",
        width: 1280,
        height: 640,
        alt: "Capybara · Self-hosted AI agents for your team",
      },
    ],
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
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static inline script prevents theme flash before hydration */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
