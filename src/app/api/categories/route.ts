import { connection } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';

export async function GET() {
  await connection();
  const { data, error } = await supabaseAdmin
    .from('categories')
    .select('*')
    .order('name');

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}
