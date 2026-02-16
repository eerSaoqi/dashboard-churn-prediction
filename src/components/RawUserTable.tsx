"use client";
import { useState } from "react";
import { Search, Mail, Phone, Calendar, Hash, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface RawUserData {
    id: number;
    username: string;
    email: string;
    login_freq: number;
    last_login_days: number;
    total_transactions: number;
    no_wa?: string;
    created_at?: string;
}

interface RawUserTableProps {
    data: RawUserData[];
}

export function RawUserTable({ data }: RawUserTableProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredData = data.filter(user => {
        return user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (user.no_wa && user.no_wa.includes(searchTerm));
    });

    return (
        <div className="glass-panel rounded-2xl overflow-hidden mt-8 border border-white/20 shadow-xl bg-white/70 dark:bg-slate-900/50">
            {/* Table Header / Search */}
            <div className="p-6 border-b border-black/5 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-xl font-bold dark:text-white">Master Data</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Cari username, email, atau WA..."
                        className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-80 dark:text-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-100 dark:bg-slate-800/50 text-slate-900 dark:text-slate-200 text-[10px] uppercase font-black tracking-widest">
                        <tr>
                            <th className="px-6 py-4"><div className="flex items-center gap-2"><Hash size={12} /> ID</div></th>
                            <th className="px-6 py-4"><div className="flex items-center gap-2"><User size={12} /> Customer</div></th>
                            <th className="px-6 py-4"><div className="flex items-center gap-2"><Phone size={12} /> WhatsApp</div></th>
                            <th className="px-6 py-4 text-center">Login Freq</th>
                            <th className="px-6 py-4 text-center">Last Login (Days)</th>
                            <th className="px-6 py-4 text-center">Transactions</th>
                            <th className="px-6 py-4 text-right"><div className="flex items-center gap-2 justify-end"><Calendar size={12} /> Created At</div></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10 dark:divide-white/5">
                        <AnimatePresence>
                            {filteredData.map((user) => (
                                <motion.tr
                                    key={user.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                >
                                    <td className="px-6 py-4 text-[10px] font-mono text-slate-900 dark:text-slate-400 font-bold">#{user.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-black text-sm text-slate-900 dark:text-slate-100">{user.username}</div>
                                        <div className="text-[11px] text-black dark:text-slate-400 flex items-center gap-1 font-medium">
                                            <Mail size={10} /> {user.email}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-slate-300">
                                        {user.no_wa || <span className="text-slate-400 text-xs italic">-</span>}
                                    </td>
                                    <td className="px-6 py-4 text-center font-black text-sm text-indigo-700 dark:text-indigo-400">
                                        {user.login_freq}x
                                    </td>
                                    <td className="px-6 py-4 text-center text-sm dark:text-slate-200 text-slate-900 font-bold">
                                        {user.last_login_days} hari lalu
                                    </td>
                                    <td className="px-6 py-4 text-center font-black text-sm text-emerald-700 dark:text-emerald-500">
                                        {user.total_transactions}
                                    </td>
                                    <td className="px-6 py-4 text-right text-[11px] text-slate-900 dark:text-slate-400 font-black">
                                        {user.created_at ? new Date(user.created_at).toLocaleDateString('id-ID', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        }) : '-'}
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
                {filteredData.length === 0 && (
                    <div className="p-20 text-center">
                        <p className="text-slate-400 text-sm">Tidak ada data pengguna yang ditemukan.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
