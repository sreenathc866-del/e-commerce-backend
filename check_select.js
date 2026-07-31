const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
dotenv.config({ path: 'd:\\e-commerce\\backend\\.env' });
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function main() {
  const userId = '8a2e7f97-7b5a-4a36-81fc-51635f34b9e4';
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id, total_amount, status, payment_status, created_at,
      order_items (
        id, quantity, unit_price,
        products ( title )
      )
    `)
    .eq('customer_id', userId)
    .order('created_at', { ascending: false });

  console.log('Error:', error);
  console.log('Data:', JSON.stringify(data, null, 2));
}
main();
