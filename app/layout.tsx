import localFont from "next/font/local";
import "./globals.css";
import "./studio.css";
import "./chapters.css";
import "./play.css";
const body = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--body",
});
const display = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--heading",
});
export const metadata = {
  title: "Shodmuhammad Shodiyorov — Front-end Developer",
  description:
    "Interactive websites, games and experiments by Shodmuhammad Shodiyorov.",
  icons: { icon: { url: "/favicon-sh.svg", type: "image/svg+xml" } },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={body.variable + " " + display.variable}>{children}</body>
    </html>
  );
}
