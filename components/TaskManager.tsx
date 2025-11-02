'use client'
import React, { useEffect, useState } from 'react'
import { PlusCircle } from 'lucide-react'

type Task = { id: string; contactId: string; title: string; completed: boolean }

export default function TaskManager({ contactId }: { contactId?: string }) {
  const [tasks,setTasks] = useState<Task[]>([])
  const [text,setText] = useState('')
  const [saving,setSaving] = useState(false)

  useEffect(()=>{ load() }, [])

  async function load(){
    const res = await fetch('/api/tasks')
    const data = await res.json()
    setTasks(data.tasks || [])
  }

  async function add(){
    if (!text.trim()) return
    setSaving(true)
    const tempId = 'temp-'+Date.now()
    const optimistic = { id: tempId, contactId: contactId||'', title:text, completed:false }
    setTasks(t=>[optimistic,...t])
    setText('')
    try {
      const res = await fetch('/api/tasks', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({ contactId: contactId||'', title:text }) })
      const j = await res.json()
      if (j.task) {
        // replace temp item with real one
        setTasks(t=> t.map(x=> x.id===tempId ? j.task : x))
      } else {
        // rollback
        setTasks(t=> t.filter(x=>x.id!==tempId))
      }
    } catch(e) {
      setTasks(t=> t.filter(x=>x.id!==tempId))
      alert('Failed to create task. Check your connection.')
    } finally {
      setSaving(false)
    }
  }

  async function toggle(id:string){
    // optimistic toggle
    setTasks(t=>t.map(x=>x.id===id?{...x,completed:!x.completed}:x))
    try {
      const target = tasks.find(t=>t.id===id)
      await fetch('/api/tasks', { method:'PATCH', headers:{'content-type':'application/json'}, body:JSON.stringify({ id, completed: !target?.completed }) })
    } catch(e) {
      alert('Failed to update task')
      load()
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 px-3 py-2 border rounded" placeholder="New task"/>
        <button onClick={add} disabled={saving} className="px-4 py-2 bg-slate-800 text-white rounded flex items-center gap-2">
          <PlusCircle size={16}/> Add
        </button>
      </div>
      <ul className="space-y-2 max-h-[60vh] overflow-auto">
        {tasks.map(t=>(
          <li key={t.id} className="p-2 bg-white rounded flex items-center justify-between border">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={t.completed} onChange={()=>toggle(t.id)} />
              <span className={t.completed ? 'line-through text-slate-400' : ''}>{t.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
