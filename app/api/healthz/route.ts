
import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';
export async function GET() {
  await kv.set("health","ok");
  return NextResponse.json({ ok: true });
}
