import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Admin Churn Predictor | Premium Dashboard",
  description: "Modern churn management and prediction dashboard built with Next.js, Tailwind, and Supabase.",
};

import Sidebar from "@/components/Sidebar";
import { Menu, ShieldCheck } from "lucide-react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-slate-50 dark:bg-slate-950 overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <div className="flex flex-col lg:flex-row min-h-screen">
            {/* Mobile Header */}
            <header className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 sticky top-0 z-50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <ShieldCheck className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-black tracking-tighter dark:text-white uppercase">
                  Churn<span className="text-indigo-600">360</span>
                </span>
              </div>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-all">
                <Menu size={24} className="dark:text-white" />
              </button>
            </header>

            <Sidebar />
            <main className="flex-1 w-full max-w-full overflow-x-hidden lg:pl-72">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
