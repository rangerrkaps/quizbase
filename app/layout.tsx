import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QUIZBASE",
  description: "A global quizzing knowledge database",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="border-b border-white/10 bg-[#09090b] text-white">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-6 py-4">
            <Link href="/" className="mr-auto text-xl font-bold tracking-tight">QUIZ<span className="text-blue-400">BASE</span></Link>
            {[["People", "/people"], ["Events", "/events"], ["Topics", "/topics"], ["Sports", "/sports"], ["Technology", "/technology"], ["Cinema", "/cinema"], ["Questions", "/questions"], ["Search", "/search"]].map(([label, href]) => <Link key={href} href={href} className="text-sm text-zinc-400 transition hover:text-white">{label}</Link>)}
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
