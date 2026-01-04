
import { NextResponse } from 'next/server';
import { v4 as uuid } from 'uuid';
import { kv } from '@vercel/kv';

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.content) return NextResponse.json({ error: "Content required" }, { status: 400 });

  const id = uuid();
  await kv.set(`paste:${id}`, { content: body.content, views: 0 });

  return NextResponse.json({
    id,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`
  });
}
