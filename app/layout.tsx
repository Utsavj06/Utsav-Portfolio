import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utsav Jaiswal | React & Next.js Developer",
  description:
    "Frontend engineer building responsive React and Next.js applications, dashboards, and API-driven experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}