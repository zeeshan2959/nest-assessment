import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA = path.join(process.cwd(), 'data', 'contacts.json');

function readData() {
  try { return JSON.parse(fs.readFileSync(DATA, 'utf-8')); }
  catch { return { contacts: [] }; }
}

export async function GET(req: Request) {
  // supports pagination, search, sort via query
  const url = new URL(req.url);
  const q = url.searchParams.get('q') || '';
  const page = Number(url.searchParams.get('page') || '1');
  const per = Number(url.searchParams.get('per') || '50');
  const sort = url.searchParams.get('sort') || 'name';

  const all = readData().contacts || [];
  let filtered = all.filter((c: any) => c.name.toLowerCase().includes(q.toLowerCase()) || c.email.toLowerCase().includes(q.toLowerCase()));

  if (sort === 'name') filtered = filtered.sort((a:any,b:any)=>a.name.localeCompare(b.name));
  if (sort === 'company') filtered = filtered.sort((a:any,b:any)=>a.company.localeCompare(b.company));

  const start = (page-1)*per;
  const pageItems = filtered.slice(start, start+per);

  return NextResponse.json({ total: filtered.length, page, per, items: pageItems });
}
