import ContactList from '../../components/ContactList'
import TaskManager from '../../components/TaskManager'

export default function ContactsPage() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <h2 className="text-xl font-semibold mb-3">Contacts</h2>
        <ContactList />
      </div>
      <aside className="col-span-1">
        <h3 className="text-lg font-semibold mb-3">Tasks</h3>
        <TaskManager />
      </aside>
    </div>
  )
}
