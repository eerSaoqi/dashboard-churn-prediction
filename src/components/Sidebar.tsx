"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Settings,
    Database,
    Activity,
    ShieldCheck,
    Zap,
    Trash2
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const menuItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Data Pengguna", href: "/users", icon: Users },
    { name: "AI Analytics", href: "#", icon: Activity, disabled: true },
    { name: "Database", href: "#", icon: Database, disabled: true },
];

export default function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();
    const [generating, setGenerating] = useState(false);
    const [resetting, setResetting] = useState(false);

    const handleGenerate = async () => {
        setGenerating(true);
        const loadingToast = toast.loading("Sedang membangkitkan data...");
        try {
            const response = await fetch("/api/generate", { method: "POST" });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error);
            toast.success(result.message, { id: loadingToast });
            // Force refresh data
            router.refresh();
            setTimeout(() => window.location.reload(), 500); // Double ensure with hard reload
        } catch (error: any) {
            toast.error("Gagal: " + error.message, { id: loadingToast });
        } finally {
            setGenerating(false);
        }
    };

    const handleReset = async () => {
        if (!confirm("Yakin ingin menghapus semua data demo?")) return;

        setResetting(true);
        const loadingToast = toast.loading("Menghapus data...");
        try {
            const response = await fetch("/api/reset", { method: "POST" });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error);
            toast.success(result.message, { id: loadingToast });
            // Force refresh data
            router.refresh();
            setTimeout(() => window.location.reload(), 500);
        } catch (error: any) {
            toast.error("Gagal: " + error.message, { id: loadingToast });
        } finally {
            setResetting(false);
        }
    };

    return (
        <div className="hidden lg:flex flex-col w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-white/10 h-screen fixed left-0 top-0 z-40 overflow-hidden transition-all duration-300">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <ShieldCheck className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-black tracking-tighter dark:text-white uppercase">
                        Churn<span className="text-indigo-600">360</span>
                    </span>
                </div>

                <nav className="space-y-2">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.name}
                                href={item.disabled ? "#" : item.href}
                                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all group ${isActive
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5"
                                    } ${item.disabled ? "opacity-40 cursor-not-allowed" : ""}`}
                            >
                                <Icon size={20} className={isActive ? "text-white" : "group-hover:text-indigo-500 transition-colors"} />
                                <span className="font-bold text-sm tracking-tight">{item.name}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="active-pill"
                                        className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 space-y-4">
                <div className="flex gap-2">
                    <button
                        onClick={handleReset}
                        disabled={generating || resetting}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 font-black text-[10px] uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 border border-red-100 dark:border-red-900/50"
                    >
                        <Trash2 size={14} className={resetting ? "animate-spin" : ""} />
                        {resetting ? "..." : "Reset"}
                    </button>

                    <button
                        onClick={handleGenerate}
                        disabled={generating || resetting}
                        className="flex-[2] flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black text-[10px] uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                    >
                        <Database size={14} className={generating ? "animate-spin" : ""} />
                        {generating ? "..." : "Generate 20"}
                    </button>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-500/20">
                    <div className="flex items-center gap-2 mb-2">
                        <Zap size={16} className="text-indigo-600 dark:text-indigo-400" />
                        <span className="text-xs font-black text-indigo-900 dark:text-indigo-200 uppercase tracking-widest">
                            AI Powered
                        </span>
                    </div>
                    <p className="text-[10px] text-indigo-700/70 dark:text-indigo-300/60 font-bold leading-relaxed">
                        Your retention engine is active and monitoring 24/7.
                    </p>
                </div>
            </div>
        </div>
    );
}
