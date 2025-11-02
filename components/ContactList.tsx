'use client'
import React, { useEffect, useState, useMemo } from 'react'
import { FixedSizeList as List } from 'react-window'
import { Search, ChevronLeft, ChevronRight, SortAsc, Users } from 'lucide-react'
import clsx from 'clsx'

type Contact = { id: string; name: string; email: string; company: string; phone: string }

function useDebounce<T>(value: T, delay = 300) {
  const [v, setV] = useState(value)
  useEffect(()=> {
    const t = setTimeout(()=> setV(value), delay)
    return ()=> clearTimeout(t)
  }, [value, delay])
  return v
}

export default function ContactList() {
  const [q,setQ] = useState('')
  const [items,setItems] = useState<Contact[]>([])
  const [page,setPage] = useState(1)
  const [total,setTotal] = useState(0)
  const [sort,setSort] = useState('name')
  const per = 100
  const debouncedQ = useDebounce(q, 250)

  useEffect(()=>{ fetchList() }, [debouncedQ,page,sort])

  async function fetchList(){
    const res = await fetch(`/api/contacts?q=${encodeURIComponent(debouncedQ)}&page=${page}&per=${per}&sort=${sort}`)
    const data = await res.json()
    setItems(data.items)
    setTotal(data.total)
  }

  const Row = ({ index, style }: any) => {
    const c = items[index]
    if (!c) return <div style={style} className="p-3">Loading...</div>
    return (
      <div style={style} className="p-3 flex items-center justify-between border-b bg-white hover:bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
            <Users size={18} />
          </div>
          <div>
            <div className="font-medium">{c.name}</div>
            <div className="text-sm text-slate-500">{c.email} • {c.company}</div>
          </div>
        </div>
        <div className="text-sm text-slate-700">{c.phone}</div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
            <input aria-label="Search contacts" value={q} onChange={e=>{setQ(e.target.value); setPage(1)}} placeholder="Search by name, email or company" className="pl-10 pr-3 py-2 rounded border w-full focus:outline-none focus:ring-2 focus:ring-slate-300"/>
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value)} className="px-3 py-2 border rounded">
            <option value="name">Name</option>
            <option value="company">Company</option>
          </select>
        </div>
      </div>

      <div className="h-[600px] border rounded overflow-hidden">
        <List height={600} itemCount={items.length} itemSize={72} width={'100%'}>
          {Row}
        </List>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">Showing {(page-1)*per + (items.length ? 1 : 0)} - {(page-1)*per + items.length} of {total}</div>
        <div className="flex gap-2 items-center">
          <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} className={clsx('px-3 py-1 rounded border flex items-center gap-2', page===1 && 'opacity-50 cursor-not-allowed')}>
            <ChevronLeft size={16}/> Prev
          </button>
          <div className="text-sm">Page {page}</div>
          <button disabled={(page*per)>=total} onClick={()=>setPage(p=>p+1)} className={clsx('px-3 py-1 rounded border flex items-center gap-2', (page*per)>=total && 'opacity-50 cursor-not-allowed')}>
            Next <ChevronRight size={16}/>
          </button>
        </div>
      </div>
    </div>
  )
}
