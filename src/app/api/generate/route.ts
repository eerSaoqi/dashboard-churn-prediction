import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function POST() {
    try {
        const firstNames = ["Budi", "Siti", "Andi", "Dewi", "Joko", "Rina", "Agus", "Maya", "Eko", "Lia", "Irfan", "Siska", "Toni", "Nita", "Dani", "Ayu"];
        const lastNames = ["Santoso", "Lestari", "Wijaya", "Putri", "Hidayat", "Sari", "Pratama", "Kusuma", "Saputra", "Utami", "Gunawan", "Rahayu"];

        const generateRandomUser = () => {
            const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
            const username = `${firstName.toLowerCase()}_${Math.floor(Math.random() * 999)}`;
            const email = `${username}@example.com`;

            // Generate varied data for interesting AI predictions
            const login_freq = Math.floor(Math.random() * 30) + 1; // 1 to 30 times
            const last_login_days = Math.floor(Math.random() * 60); // 0 to 60 days ago
            const total_transactions = Math.floor(Math.random() * 50); // 0 to 50 transactions
            const avg_session_time = parseFloat((Math.random() * 55 + 5).toFixed(1)); // 5 to 60 mins
            const no_wa = `628${Math.floor(Math.random() * 899999999) + 100000000}`;

            return {
                username,
                email,
                login_freq,
                last_login_days,
                total_transactions,
                avg_session_time,
                no_wa,
                risk_level: null
            };
        };

        // NUCLEAR OPTION: Fetch ALL, Filter in JS, Delete by ID
        const { data: allUsers } = await supabase
            .from('users_churn_data')
            .select('id, username')
            .limit(100); // Ambil cukup banyak sampel

        if (allUsers) {
            const idsToDelete = allUsers
                .filter(u => u.username && u.username.startsWith('user_'))
                .map(u => u.id);

            if (idsToDelete.length > 0) {
                console.log("Menghapus ID:", idsToDelete);
                await supabase
                    .from('users_churn_data')
                    .delete()
                    .in('id', idsToDelete);
            }
        }

        // 2. Generate new fresh users
        const users = Array.from({ length: 20 }, generateRandomUser);

        const { data, error } = await supabase
            .from('users_churn_data')
            .insert(users)
            .select();

        if (error) throw error;

        return NextResponse.json({
            message: "Database di-reset! 20 data baru telah dibuat.",
            count: data ? data.length : 20
        });

    } catch (error: any) {
        console.error("Generate API Error:", error);
        return NextResponse.json(
            { error: error.message || "Gagal membuat data acak" },
            { status: 500 }
        );
    }
}
