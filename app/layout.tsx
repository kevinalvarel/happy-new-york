import type { Metadata } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans, VT323 } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  title: "For my honey bunny pecel madiun",
  description:
    "Surat tahun baru 2027 bernuansa pink dan scrapbook lucu, spesial untuk kamu yaa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${caveat.variable} ${jakarta.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink font-sans selection:bg-tape/70 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
