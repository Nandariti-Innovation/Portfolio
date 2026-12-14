import type { Metadata } from "next";
import "../index.css";
import person from "./person.json";

const title = "Deepanshu Gulia - Portfolio";
export const viewport = { themeColor: "#050505" };
export const metadata: Metadata = {
  title,
  description: person.description,
  authors: [{ name: person.name }],
  keywords: "Deepanshu Gulia, portfolio, projects, skills, Blogs, personal website, frontend developer, javascript developer, typescript developer, full stack developer, react developer, react native, three.js, robotics software, personal portfolio, application developer, node.js developer, sql developer, software engineer, software development",
  icons: { icon: ["/favicon-32x32.png", "/favicon-16x16.png"], apple: "/apple-touch-icon.png" },
  manifest: "/site.webmanifest",
  openGraph: { title, description: person.description, images: [person.image], url: person.url, type: "website" },
  twitter: { card: "summary_large_image", creator: "@deepanshugulia", title, description: person.description, images: [person.image] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/manrope-400-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/dm-mono-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="dark">
        <div id="root">{children}</div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
