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
  title: "QUIZBASE ARENA — Prep Smarter. Quiz Harder.",
  description: "A high-energy quizzing knowledge base: people, events, topics, sports, tech, cinema + an interactive quiz arena for juniors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="arena-bg" aria-hidden="true" />
        <div className="arena-grid" aria-hidden="true" />
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#070714]/80 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-5 gap-y-3 px-6 py-4">
            <Link href="/" className="mr-auto flex items-center gap-2 text-xl font-black tracking-tight">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-lime-300 to-cyan-400 text-lg text-black">⚡</span>
              QUIZ<span className="text-lime-300">BASE</span>
              <span className="chip ml-1 hidden !py-1 text-[0.65rem] text-lime-200 sm:inline-flex">ARENA</span>
            </Link>
            {[["People", "/people"], ["Events", "/events"], ["Topics", "/topics"], ["Sports", "/sports"], ["Tech", "/technology"], ["Cinema", "/cinema"], ["Tech Prep", "/tech-prep"], ["Wiki", "/wiki"], ["Search", "/search"]].map(([label, href]) => <Link key={href} href={href} className="text-sm font-medium text-zinc-400 transition hover:text-white">{label}</Link>)}
            <Link href="/questions" className="btn-arena btn-primary arena-glow !px-5 !py-2.5 text-sm">▶ Play Quiz</Link>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-white/10 px-6 py-10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-zinc-500">
            <p><span className="font-black text-white">QUIZBASE ARENA</span> · Built for curious quizzers · Sources shown on every card</p>
            <div className="flex gap-5">
              <Link href="/questions" className="hover:text-lime-300">Quiz Arena</Link>
              <Link href="/tech-prep" className="hover:text-lime-300">Tech Prep</Link>
              <Link href="/wiki" className="hover:text-lime-300">Mini-Wiki</Link>
              <Link href="/search" className="hover:text-lime-300">Search</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
