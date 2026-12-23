import { Inbox } from 'lucide-react'
export default function EmptyState({ text = 'Nothing here yet. Add your first record.' }) {
  return <div className="text-center text-secondary p-5"><Inbox /><p className="mb-0 mt-2">{text}</p></div>
}
