import { NextResponse } from 'next/server';
import { readDb } from '@/lib/db';

export async function GET(_req, { params }) {
  const { id } = await params;  // Next.js 16: params 是 Promise
  const db = await readDb();
  const p = (db.posts || []).find(x => x.id === id);
  return NextResponse.json(p || null, { status: p ? 200 : 404 });
}