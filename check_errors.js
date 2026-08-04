import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

async function check() {
    const { data, error } = await supabase.from('profiles').select('*').limit(1);
    console.log('Profiles Error:', error);
    
    const { data: d2, error: e2 } = await supabase.from('addresses').select('*').limit(1);
    console.log('Addresses Error:', e2);
}
check();
