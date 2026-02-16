"use client";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { StatsCard } from "@/components/StatsCard";
import { ChurnTable } from "@/components/ChurnTable";
import { RiskChart } from "@/components/RiskChart";
import { TrendsChart } from "@/components/TrendsChart";
import { useRouter } from "next/navigation";
import { Users, AlertTriangle, Zap, CheckCircle, RefreshCw, Sun, Moon, Lightbulb, ArrowUpRight } from "lucide-react";
import { toast, Toaster } from "sonner";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

export default function Dashboard() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    high: 0,
    medium: 0,
    low: 0
  });

  const fetchData = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("users_churn_data")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      if (data) {
        console.log("SUPABASE DEBUG - Raw Data:", data);
        setUsers(data);

        // Use case-insensitive matching for risk levels
        const high = data.filter(u => String(u.risk_level).toUpperCase() === "HIGH").length;
        const medium = data.filter(u => String(u.risk_level).toUpperCase() === "MEDIUM").length;
        const low = data.filter(u => String(u.risk_level).toUpperCase() === "LOW").length;

        setStats({
          total: data.length,
          high,
          medium,
          low
        });
      }
    } catch (error: any) {
      toast.error("Failed to fetch data: " + error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    fetchData();

    const channel = supabase
      .channel("users_churn_data_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "users_churn_data" },
        () => {
          console.log("REALTIME - Database changed, refreshing...");
          fetchData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchData]);



  const handleSync = async () => {
    setSyncing(true);
    const loadingToast = toast.loading("Syncing with AI Engine...");

    try {
      const response = await fetch("/api/sync", {
        method: "POST",
      });
      const result = await response.json();

      console.log("SYNC DEBUG - API Response:", result);

      if (!response.ok) {
        throw new Error(result.error || "Sync failed");
      }

      toast.success(result.message || `AI Prediction Complete!`, { id: loadingToast });

      // Add a small delay to let Supabase finish indexing/writing
      toast.info("Updating dashboard...");
      setTimeout(() => {
        fetchData();
      }, 1500);

    } catch (error: any) {
      toast.error("Sync Error: " + error.message, { id: loadingToast });
    } finally {
      setSyncing(false);
    }
  };

  const handleContact = (user: any, type: 'whatsapp' | 'email') => {
    if (type === 'whatsapp') {
      console.log("DEBUG - User Object:", user);
      // Get the raw number from possible field names: no_wa, whatsapp, or phone
      let rawNumber = user.no_wa || user.whatsapp || user.phone || "";

      // Clean up the number: remove non-digits
      let cleanNumber = rawNumber.replace(/\D/g, '');

      // If it starts with '08', replace with '628' (Indonesian format)
      if (cleanNumber.startsWith('0')) {
        cleanNumber = '62' + cleanNumber.substring(1);
      }

      if (!cleanNumber) {
        toast.error("WhatsApp number is missing for this user");
        console.warn("User object without phone number:", user);
        return;
      }

      const message = `Halo ${user.username}, kami sadar Anda sudah lama tidak aktif. Apakah ada yang bisa kami bantu?`;
      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank");
    } else {
      const subject = "Exclusive Offer for You!";
      const body = `Hi ${user.username},\n\nWe miss you! Here's a special discount to get you started again...`;
      window.open(`mailto:${user.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, "_blank");
    }
  };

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
            <h1 className="text-3xl font-bold tracking-tight">Dashboard <span className="text-indigo-600">AI</span></h1>
            <p className="text-slate-500 font-medium">Prediksi churn & mesin retensi proaktif.</p>
          </div>

          <div className="flex items-center gap-3">
            {mounted && (
              <>
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2.5 rounded-xl bg-white/50 dark:bg-white/10 hover:bg-white/80 transition-all border border-white/20"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
                </button>
              </>
            )}

            <button
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg active:scale-95"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              Run AI Prediction
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard title="Total Users" value={stats.total} icon={Users} colorClass="text-indigo-600" glowColor="bg-indigo-500" />
          <StatsCard title="At High Risk" value={stats.high} icon={AlertTriangle} colorClass="text-red-500" glowColor="bg-red-500" pulse={stats.high > 0} />
          <StatsCard title="Monitoring" value={stats.medium} icon={Zap} colorClass="text-amber-500" glowColor="bg-amber-500" />
          <StatsCard title="Safe Hub" value={stats.low} icon={CheckCircle} colorClass="text-emerald-500" glowColor="bg-emerald-500" />
        </div>

        {/* Middle Section: Trends, Risk & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <TrendsChart data={users} />
          </div>
          <div className="lg:col-span-1">
            <RiskChart data={{ HIGH: stats.high, MEDIUM: stats.medium, LOW: stats.low }} />
          </div>
          <div className="lg:col-span-1">
            <div className="glass-panel p-6 rounded-2xl bg-[#1e293b] dark:bg-slate-900/50 border-white/10 mt-8 h-full shadow-2xl">
              <div className="flex items-center gap-2 mb-6 text-white">
                <Lightbulb size={20} className="text-amber-400" />
                <h2 className="font-bold">Next Best Action</h2>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-black/20 rounded-xl border border-white/5 group hover:bg-black/30 transition-all">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Priority 1</p>
                  <p className="text-sm font-bold text-white">Offer Loyalty Bonus to Top 5 High-Risk Users</p>
                  <button className="flex items-center gap-1 text-[10px] mt-3 text-white/50 hover:text-white transition-colors uppercase font-bold tracking-tighter">
                    View Users <ArrowUpRight size={12} />
                  </button>
                </div>
                <div className="p-4 bg-black/20 rounded-xl border border-white/5 group hover:bg-black/30 transition-all">
                  <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">Priority 2</p>
                  <p className="text-sm font-bold text-white">Schedule Maintenance for Dormant Segments</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table Section - Full Width for Maximum Reading Space */}
        <div className="w-full">
          <ChurnTable data={users} onContact={handleContact} />
        </div>
      </div>
    </main>
  );
}
