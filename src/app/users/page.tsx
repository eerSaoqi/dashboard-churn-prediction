"use client";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { RawUserTable } from "@/components/RawUserTable";
import { Download, Plus, FileText, Database, Activity, ShieldCheck, Zap } from "lucide-react";
import { StatsCard } from "@/components/StatsCard";
import { toast, Toaster } from "sonner";

export default function UsersPage() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            const { data, error } = await supabase
                .from("users_churn_data")
                .select("*")
                .order("created_at", { ascending: false });

            if (error) throw error;
            if (data) setUsers(data);
        } catch (error: any) {
            toast.error("Failed to fetch data: " + error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();

        const channel = supabase
            .channel("users_churn_data_raw_changes")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "users_churn_data" },
                () => fetchData()
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [fetchData]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <main className="min-h-screen p-4 md:p-8 lg:p-12 gradient-bg bg-[var(--background)]">
            <Toaster position="top-right" richColors />

            <div className="max-w-[1600px] mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h1 className="text-3xl font-bold tracking-tight">Master <span className="text-indigo-600">Data Pengguna</span></h1>
                        </div>
                        <p className="text-slate-500 font-medium">Data mentah langsung dari database Supabase.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
                            <Download size={16} /> Export CSV
                        </button>
                        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
                            <Plus size={16} /> Tambah Data
                        </button>
                    </div>
                </div>

                {/* Stats Grid using StatsCard component */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <StatsCard
                        title="Total Database"
                        value={users.length}
                        icon={Database}
                        colorClass="text-indigo-600"
                        glowColor="bg-indigo-500"
                    />
                    <StatsCard
                        title="Avg. Login Freq"
                        value={(users.reduce((acc, curr) => acc + curr.login_freq, 0) / (users.length || 1)).toFixed(1) + 'x'}
                        icon={Activity}
                        colorClass="text-amber-500"
                        glowColor="bg-amber-500"
                    />
                    <StatsCard
                        title="Avg. Transactions"
                        value={(users.reduce((acc, curr) => acc + curr.total_transactions, 0) / (users.length || 1)).toFixed(1)}
                        icon={Zap}
                        colorClass="text-blue-500"
                        glowColor="bg-blue-500"
                    />
                    <StatsCard
                        title="Data Health"
                        value="Verified"
                        icon={ShieldCheck}
                        colorClass="text-emerald-500"
                        glowColor="bg-emerald-500"
                    />
                </div>

                {/* Table Section */}
                <div className="w-full overflow-x-auto rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm bg-white dark:bg-slate-900">
                    <div className="min-w-[1000px]">
                        <RawUserTable data={users} />
                    </div>
                </div>
            </div>
        </main>
    );
}
