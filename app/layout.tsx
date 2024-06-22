import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "قالی شویی روژین",
  description: "قالی شویی روژین",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
