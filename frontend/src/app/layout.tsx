import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Doodles",
  description: "All your Doodle polls in one place",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-page text-black">{children}</body>
    </html>
  );
}
