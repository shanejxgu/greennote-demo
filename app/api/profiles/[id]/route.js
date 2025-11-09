// app/api/profiles/[id]/route.js
import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET(_req, { params }) {
  const { id } = await params;  // Next.js 16 需要 await
  const db = await readDb();
  const p = (db.profiles || []).find(x => x.id === id);
  return NextResponse.json(p || { id, displayName:'', companyType:'sell', email:'', phone:'', bio:'' });
}

export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  const db = await readDb();

  db.profiles = db.profiles || [];
  const i = db.profiles.findIndex(x => x.id === id);
  if (i >= 0) db.profiles[i] = { ...db.profiles[i], ...body, id };
  else db.profiles.push({ id, ...body });

  await writeDb(db);
  return NextResponse.json({ ok: true });
}