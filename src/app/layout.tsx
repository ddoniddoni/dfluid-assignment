import type { Metadata } from "next";
import { Exo_2, Montserrat } from "next/font/google";
import "./globals.scss";

const exo2 = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "dfluid-assignment",
  description:
    "Profile cards, a newsletter signup and landmarks you can filter by continent and year.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${exo2.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
