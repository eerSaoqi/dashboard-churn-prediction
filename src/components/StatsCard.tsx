"use client";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    colorClass: string;
    glowColor?: string;
    pulse?: boolean;
}

export function StatsCard({ title, value, icon: Icon, colorClass, glowColor, pulse }: StatsCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className={`glass-panel rounded-2xl p-6 relative overflow-hidden group ${pulse ? 'pulse-high' : ''}`}
        >
            <div className={`absolute top-0 right-0 w-24 h-24 blur-[60px] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 ${glowColor}`} />

            <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-white/50 dark:bg-white/5 ${colorClass}`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>

            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <h3 className="text-2xl font-bold mt-1 tracking-tight">{value}</h3>
            </div>
        </motion.div>
    );
}
