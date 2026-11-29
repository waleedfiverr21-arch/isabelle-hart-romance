export const hasSupabase = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
type Signup = { name: string; email: string; consent: boolean };
type Note = { name: string; email: string; message: string };

export async function saveSubmission(kind: 'signup' | 'contact', values: Signup | Note): Promise<'demo' | 'connected'> {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > 254) throw new Error('Please use a valid email address.');
  if (kind === 'signup' && !(values as Signup).consent) throw new Error('Please tick the reader updates consent box.');
  if (kind === 'contact' && (values.name.length < 2 || (values as Note).message.length < 20)) throw new Error('Please add your name and a note of at least 20 characters.');
  if (!hasSupabase) {
    const key = `isabelle-hart-${kind}-demo`;
    let records: unknown[] = [];
    try { const stored = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(stored)) records = stored; } catch { /* A malformed old draft should not block a fresh note. */ }
    localStorage.setItem(key, JSON.stringify([...records.slice(-49), { ...values, created_at: new Date().toISOString() }]));
    return 'demo';
  }
  const { createClient } = await import('@supabase/supabase-js');
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
  const query = kind === 'signup'
    ? client.from('reader_signups').insert(values as Signup)
    : client.from('reader_messages').insert(values as Note);
  const { error } = await query;
  if (error && !(kind === 'signup' && error.code === '23505')) throw new Error('We couldn’t save that just now. Please try again in a moment.');
  return 'connected';
}
