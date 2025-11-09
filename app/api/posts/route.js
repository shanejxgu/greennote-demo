import { NextResponse } from 'next/server';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.posts || []);
}

export async function POST(req) {
  const body = await req.json();
  if (!body.title || !body.content) {
    return NextResponse.json({ error: 'Missing title/content' }, { status: 400 });
  }
  const db = await readDb();
  const item = {
    id: Date.now().toString(),
    authorId: body.authorId || 'ctic',
    title: body.title.trim(),
    content: body.content.trim(),
    createdAt: new Date().toISOString()
  };
  db.posts = db.posts || [];
  db.posts.unshift(item);
  await writeDb(db);
  return NextResponse.json(item, { status: 201 });
}