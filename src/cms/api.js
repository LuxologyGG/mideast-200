// Instructor accounts and site edits live in a private database schema. The browser can only call
// the m200_* functions below; every check (passwords, lockouts, sessions, who may do what) runs there.
const BASE = 'https://ipztsygiyifvrmecsdab.supabase.co/rest/v1/rpc/';
// Publishable key: meant to be public. On its own it can only call those functions.
const KEY = 'sb_publishable_dED-XzzPSMfeUmM1XEwdsg_UH_XibUF';

export async function rpc(fn, args = {}) {
  const res = await fetch(BASE + fn, {
    method: 'POST',
    headers: {apikey: KEY, 'Content-Type': 'application/json'},
    body: JSON.stringify(args)
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

// Checks a new password against known data breaches. Only the first 5 characters of its SHA-1 hash
// leave the browser (k-anonymity). Returns 0 when the check can't run, so it never blocks setup.
export async function breachCount(password) {
  try {
    const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password));
    const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    const res = await fetch('https://api.pwnedpasswords.com/range/' + hex.slice(0, 5), {headers: {'Add-Padding': 'true'}});
    if (!res.ok) return 0;
    const line = (await res.text()).split('\n').find(l => l.startsWith(hex.slice(5)));
    return line ? parseInt(line.split(':')[1], 10) || 0 : 0;
  } catch {return 0;}
}
