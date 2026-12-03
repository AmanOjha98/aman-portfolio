import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aman Ojha | Full-stack Software Engineer",
  description:
    "Aman Ojha is a full-stack software engineer building reliable product systems, event-driven services, and thoughtful web experiences.",
  applicationName: "Aman Ojha Portfolio",
  creator: "Aman Ojha",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  keywords: [
    "Aman Ojha",
    "full-stack software engineer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Kafka",
    "remote engineer",
  ],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
