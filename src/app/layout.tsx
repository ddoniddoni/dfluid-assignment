import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "dfluid-assignment",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
