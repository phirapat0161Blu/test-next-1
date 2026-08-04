import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const FILE = path.join(process.cwd(), 'resume_draft.md');

export async function GET() {
  try {
    const content = await fs.readFile(FILE, 'utf8');
    return NextResponse.json({ content });
  } catch (e) {
    return NextResponse.json({ content: '' }, { status: 200 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const content = typeof body === 'string' ? body : body.content || '';
    await fs.writeFile(FILE, content, 'utf8');
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, message: String(e) }, { status: 500 });
  }
}
