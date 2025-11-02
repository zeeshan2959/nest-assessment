import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome</h2>
      <p>This is a demo Next.js + Tailwind app scaffold for the Contacts & Tasks assessment.</p>
      <div className="flex gap-4">
        <Link href="/contacts" className="px-4 py-2 bg-slate-800 text-white rounded">Open Contacts</Link>
      </div>
    </div>
  )
}
