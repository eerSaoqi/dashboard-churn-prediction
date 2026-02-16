"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMemo } from 'react';

interface TrendsChartProps {
    data: any[];
}

export function TrendsChart({ data: rawData }: TrendsChartProps) {
    const chartData = useMemo(() => {
        if (!rawData || rawData.length === 0) return [];

        // Group by day of week
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const groups: Record<string, { name: string, high: 0, medium: 0, low: 0, sortIdx: number }> = {};

        // Initialize last 7 days including today
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(today.getDate() - i);
            const dayName = days[d.getDay()];
            const key = d.toISOString().split('T')[0];
            groups[key] = { name: dayName, high: 0, medium: 0, low: 0, sortIdx: 6 - i };
        }

        // Fill with actual data
        rawData.forEach(user => {
            const date = new Date(user.created_at).toISOString().split('T')[0];
            if (groups[date]) {
                if (user.risk_level === 'HIGH') groups[date].high++;
                else if (user.risk_level === 'MEDIUM') groups[date].medium++;
                else if (user.risk_level === 'LOW') groups[date].low++;
            }
        });

        return Object.values(groups).sort((a, b) => a.sortIdx - b.sortIdx);
    }, [rawData]);

    return (
        <div className="glass-panel p-6 rounded-2xl bg-white/50 dark:bg-slate-900/50 mt-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-bold">Churn Risk Trends</h2>
                    <p className="text-xs text-slate-500">Real-time movement across risk segments (Last 7 Days)</p>
                </div>
            </div>
            <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorLow" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Area type="monotone" dataKey="high" stroke="#ef4444" fillOpacity={1} fill="url(#colorHigh)" name="High Risk" strokeWidth={3} />
                        <Area type="monotone" dataKey="medium" stroke="#f59e0b" fill="transparent" name="Medium Risk" strokeWidth={2} strokeDasharray="5 5" />
                        <Area type="monotone" dataKey="low" stroke="#10b981" fillOpacity={1} fill="url(#colorLow)" name="Low Risk" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
