import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function POST() {
    try {
        console.log("Menghapus semua data demo...");

        // Hapus semua data yang di-generate (demo)
        // Kita bisa hapus user yang namanya dimulai 'user_%'

        // FORCE DELETE ALL STRATEGY
        console.log("Memulai penghapusan total...");

        // Hapus semua data yang id-nya tidak null (artinya semua data)
        const { error, count } = await supabase
            .from('users_churn_data')
            .delete({ count: 'exact' })
            .neq('id', '00000000-0000-0000-0000-000000000000'); // Hapus semua UUID yang valid

        if (error) {
            console.error("Gagal Reset:", error);
            throw new Error(error.message);
        }

        return NextResponse.json({
            message: `Database BERSIH! (Total dihapus: ${count || 'banyak'})`
        });

    } catch (error: any) {
        console.error("Reset API Error:", error);
        return NextResponse.json(
            { error: error.message || "Gagal reset data" },
            { status: 500 }
        );
    }
}
