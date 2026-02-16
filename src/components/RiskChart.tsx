"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

interface RiskChartProps {
    data: {
        HIGH: number;
        MEDIUM: number;
        LOW: number;
    };
}

export function RiskChart({ data }: RiskChartProps) {
    const chartData = [
        { name: "High Risk", value: data.HIGH, color: "#ef4444" },
        { name: "Medium Risk", value: data.MEDIUM, color: "#f59e0b" },
        { name: "Low Risk", value: data.LOW, color: "#10b981" },
    ];

    const total = chartData.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <div className="glass-panel rounded-2xl p-6 mt-8">
            <h2 className="text-lg font-bold mb-6">Risk Distribution</h2>
            <div style={{ width: '100%', height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={85}
                            paddingAngle={5}
                            dataKey="value"
                            label={({ percent }) => percent ? `${(percent * 100).toFixed(0)}%` : ""}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}
                            formatter={(value: number | undefined) => {
                                if (value === undefined) return ["0", "Users"];
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : "0";
                                return [`${value} (${percentage}%)`, "Users"];
                            }}
                        />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
