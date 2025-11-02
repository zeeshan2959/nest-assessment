import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const TASKS = path.join(process.cwd(), 'data', 'tasks.json');

function readTasks(){ try { return JSON.parse(fs.readFileSync(TASKS,'utf-8')); } catch { return { tasks: [] }; } }
function writeTasks(data:any){ fs.writeFileSync(TASKS, JSON.stringify(data, null, 2)); }

export async function GET() {
  return NextResponse.json(readTasks());
}

export async function POST(req: Request) {
  const body = await req.json();
  const store = readTasks();
  const id = String(Date.now()) + '-' + Math.random().toString(36).slice(2,9);
  const task = { id, ...body, completed:false };
  store.tasks.unshift(task);
  writeTasks(store);
  return NextResponse.json({ ok: true, task });
}

export async function PATCH(req: Request) {
  const body = await req.json();
  const store = readTasks();
  const idx = store.tasks.findIndex((t:any)=>t.id===body.id);
  if (idx === -1) return NextResponse.json({ ok:false }, { status:404 });
  store.tasks[idx] = { ...store.tasks[idx], ...body };
  writeTasks(store);
  return NextResponse.json({ ok:true, task:store.tasks[idx] });
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  const store = readTasks();
  store.tasks = store.tasks.filter((t:any)=>t.id!==id);
  writeTasks(store);
  return NextResponse.json({ ok:true });
}
