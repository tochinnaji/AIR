import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const formeFont = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-forme", display: "swap" });

export const metadata: Metadata = { title: "Forme | Your experience, well told", description: "Build an ATS-friendly resume from your real experience, with optional AI suggestions you control." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={formeFont.variable}>{children}</body></html>; }
