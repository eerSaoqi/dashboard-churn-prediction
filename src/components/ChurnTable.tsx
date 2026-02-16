"use client";
import { useState } from "react";
import { Search, Filter, MessageCircle, Mail, CheckCircle2, AlertCircle, Clock, Trash2, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface UserData {
    id: number;
    username: string;
    email: string;
    login_freq: number;
    last_login_days: number;
    total_transactions: number;
    risk_level: "HIGH" | "MEDIUM" | "LOW";
    no_wa?: string;
    status?: 'pending' | 'contacted' | 'resolved'; // Added status
}

interface ChurnTableProps {
    data: UserData[];
    onContact: (user: UserData, type: 'whatsapp' | 'email') => void;
}

export function ChurnTable({ data, onContact }: ChurnTableProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [riskFilter, setRiskFilter] = useState<string>("ALL");
    const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
    const [userStatuses, setUserStatuses] = useState<Record<number, string>>({});

    const filteredData = data.filter(user => {
        const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = riskFilter === "ALL" || user.risk_level === riskFilter;
        return matchesSearch && matchesFilter;
    });

    const toggleSelectAll = () => {
        if (selectedUsers.length === filteredData.length) setSelectedUsers([]);
        else setSelectedUsers(filteredData.map(u => u.id));
    };

    const toggleSelectUser = (id: number) => {
        setSelectedUsers(prev => prev.includes(id) ? prev.filter(uid => uid !== id) : [...prev, id]);
    };

    const getBadgeClass = (level: string) => {
        switch (level) {
            case "HIGH": return "bg-red-500/10 text-red-500 border-red-500/20 pulse-high px-2 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider";
            case "MEDIUM": return "bg-amber-500/10 text-amber-500 border-amber-500/20 px-2 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider";
            case "LOW": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-2 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider";
            default: return "";
        }
    };

    const getInsight = (user: UserData) => {
        if (user.last_login_days > 14) return { text: "Long Inactivity", icon: <Clock className="w-3 h-3" /> };
        if (user.login_freq < 2) return { text: "Irregular Login", icon: <AlertCircle className="w-3 h-3" /> };
        return { text: "Stable Usage", icon: <CheckCircle2 className="w-3 h-3" /> };
    };

    const getRecommendation = (risk: string) => {
        if (risk === "HIGH") return { text: "Send Discount 25%", color: "text-red-600 bg-red-50" };
        if (risk === "MEDIUM") return { text: "Product Tour Email", color: "text-amber-600 bg-amber-50" };
        return { text: "Nps Survey", color: "text-emerald-600 bg-emerald-50" };
    };

    const updateStatus = (userId: number, status: string) => {
        setUserStatuses(prev => ({ ...prev, [userId]: status }));
        toast.info(`Status updated to ${status}`);
    };

    const handleBulkAction = (action: string) => {
        toast.success(`${action} applied to ${selectedUsers.length} users`);
        setSelectedUsers([]);
    };

    return (
        <div className="glass-panel rounded-2xl overflow-hidden mt-8 border border-white/20 shadow-xl bg-white/70 dark:bg-slate-900/50">
            {/* Batch Action Bar */}
            <AnimatePresence>
                {selectedUsers.length > 0 && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-indigo-600 text-white px-6 py-3 flex items-center justify-between"
                    >
                        <span className="text-sm font-bold">{selectedUsers.length} users selected</span>
                        <div className="flex gap-4">
                            <button onClick={() => handleBulkAction('Bulk Email')} className="flex items-center gap-2 text-xs font-bold hover:bg-white/10 px-3 py-1 rounded-lg">
                                <Send size={14} /> Send Campaign
                            </button>
                            <button onClick={() => setSelectedUsers([])} className="text-xs font-bold hover:bg-white/10 px-3 py-1 rounded-lg">
                                Cancel
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Table Header / Filters */}
            <div className="p-6 border-b border-black/5 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-xl font-bold dark:text-white">Active Management</h2>
                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Find target..."
                            className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-64 dark:text-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select
                        className="px-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer dark:text-white"
                        value={riskFilter}
                        onChange={(e) => setRiskFilter(e.target.value)}
                    >
                        <option value="ALL">All Segments</option>
                        <option value="HIGH">High Risk</option>
                        <option value="MEDIUM">Medium Risk</option>
                        <option value="LOW">Low Risk</option>
                    </select>
                </div>
            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[#8b919d] text-white/90 text-[10px] uppercase font-bold tracking-widest">
                        <tr>
                            <th className="px-6 py-4 w-4">
                                <input
                                    type="checkbox"
                                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    checked={selectedUsers.length === filteredData.length && filteredData.length > 0}
                                    onChange={toggleSelectAll}
                                />
                            </th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Insight (AI)</th>
                            <th className="px-6 py-4">Risk</th>
                            <th className="px-6 py-4">Recommendation</th>
                            <th className="px-6 py-4">CRM Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                        <AnimatePresence>
                            {filteredData.map((user) => {
                                const insight = getInsight(user);
                                const reco = getRecommendation(user.risk_level);
                                const status = userStatuses[user.id] || 'Pending';

                                return (
                                    <motion.tr
                                        key={user.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className={`hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors ${selectedUsers.includes(user.id) ? 'bg-indigo-50/50 dark:bg-indigo-900/20' : ''}`}
                                    >
                                        <td className="px-6 py-4">
                                            <input
                                                type="checkbox"
                                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                checked={selectedUsers.includes(user.id)}
                                                onChange={() => toggleSelectUser(user.id)}
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="font-bold text-sm dark:text-slate-200">{user.username}</div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] text-slate-500 font-medium">
                                                        {user.email}
                                                    </span>
                                                    {user.no_wa && (
                                                        <span className="text-[10px] text-indigo-500 font-bold mt-0.5">
                                                            WA: {user.no_wa}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                                                <span className="p-1 bg-slate-100 dark:bg-slate-800 rounded">{insight.icon}</span>
                                                {insight.text}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={getBadgeClass(user.risk_level)}>{user.risk_level}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${reco.color}`}>
                                                {user.risk_level === 'LOW' ? 'Regular Monitoring' : reco.text}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={status}
                                                onChange={(e) => updateStatus(user.id, e.target.value)}
                                                className="text-[10px] font-bold bg-transparent border border-slate-200 dark:border-slate-700 rounded px-2 py-1 outline-none cursor-pointer dark:text-slate-400"
                                            >
                                                <option>Pending</option>
                                                <option>Contacted</option>
                                                <option>Resolved</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                {user.risk_level !== 'LOW' ? (
                                                    <>
                                                        <button
                                                            onClick={() => onContact(user, 'whatsapp')}
                                                            className="p-2 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg transition-all"
                                                            title="WhatsApp"
                                                        >
                                                            <MessageCircle size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => onContact(user, 'email')}
                                                            className="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-all"
                                                            title="Email"
                                                        >
                                                            <Mail size={14} />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter pr-2">
                                                        -
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </AnimatePresence>
                    </tbody>
                </table>
                {filteredData.length === 0 && (
                    <div className="p-20 text-center">
                        <div className="text-slate-300 font-black text-4xl mb-2">EMPTY</div>
                        <p className="text-slate-400 text-sm">No matches found for your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
