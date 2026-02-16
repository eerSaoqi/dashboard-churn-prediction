const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xfkdczjlgjnlnzogvhxv.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhma2RjempsZ2pubG56b2d2aHh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExNDMwODIsImV4cCI6MjA4NjcxOTA4Mn0.X-kbynZ9BNJIMXbY6ogB05FPfoqfpYk4wNmsASOpIP0';

const supabase = createClient(supabaseUrl, supabaseKey);

async function fixData() {
    console.log('Fixing data...');

    // 1. Fix missing avg_session_time
    // We want to update rows where avg_session_time is NULL to a default value (e.g. 30.0)
    const { data: fixedSession, error: errorSession } = await supabase
        .from('users_churn_data')
        .update({ avg_session_time: 30.0 })
        .is('avg_session_time', null)
        .select();

    if (errorSession) {
        console.error('Error fixing avg_session_time:', errorSession);
    } else {
        console.log(`Fixed avg_session_time for ${fixedSession.length} rows.`);
    }

    // 2. Fix 'PENDING' risk_level strings to NULL so AI can predict them
    const { data: fixedRisk, error: errorRisk } = await supabase
        .from('users_churn_data')
        .update({ risk_level: null })
        .eq('risk_level', 'PENDING')
        .select();

    if (errorRisk) {
        console.error('Error fixing risk_level:', errorRisk);
    } else {
        console.log(`Fixed risk_level for ${fixedRisk.length} rows.`);
    }

    console.log('Database fix complete.');
}

fixData();
