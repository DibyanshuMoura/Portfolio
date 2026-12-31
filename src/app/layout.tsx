import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const jetbrainsMonoNerd = localFont({
  src: [
    {
      path: "./fonts/JetBrainsMonoNerdFont-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/JetBrainsMonoNerdFont-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/JetBrainsMonoNerdFont-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/JetBrainsMonoNerdFont-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-jetbrains-mono-nerd",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: site.displayName,
    template: `%s — ${site.displayName}`,
  },
  description:
    "Dibyanshu Moura is an engineer building full-stack web applications with JavaScript, Node.js, REST APIs, and AI-assisted features.",
};

export const viewport: Viewport = {
  themeColor: "#f9f9f9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jetbrainsMonoNerd.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '((a,b,c,d,e,f,g,h)=>{let i=document.documentElement,j=["light","dark"];function k(b){var c;(Array.isArray(a)?a:[a]).forEach(a=>{let c="class"===a,d=c&&f?e.map(a=>f[a]||a):e;c?(i.classList.remove(...d),i.classList.add(f&&f[b]?f[b]:b)):i.setAttribute(a,b)}),c=b,h&&j.includes(c)&&(i.style.colorScheme=c)}if(d)k(d);else try{let a=localStorage.getItem(b)||c,d=g&&"system"===a?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":a;k(d)}catch(a){}})("class","theme","light",null,["light","dark"],null,true,true)',
          }}
        />
      </head>
      <body id="top" className="flex min-h-full flex-col">
        {children}
        <div
          aria-hidden="true"
          data-site-chrome=""
          className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-[60px] bg-gradient-to-t from-background to-transparent opacity-100 backdrop-blur-[5px] select-none [mask-image:linear-gradient(to_top,black_50%,transparent)] [-webkit-mask-image:linear-gradient(to_top,black_50%,transparent)]"
          style={{ userSelect: "none" }}
        />
      </body>
    </html>
  );
}
