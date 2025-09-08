import { Home, MessageSquare, Settings, Trash2 } from 'lucide-react'

const Sidebar = () => {
  const items = [
  { icon: Home, label: 'Home' },
  { icon: MessageSquare, label: 'New chat' },
  { icon: Settings, label: 'Settings' },
  { icon: Trash2, label: 'Clear' },
  ]

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex-shrink-0 h-screen">
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-lg font-bold">GPT Clone</h2>
      </div>
      <nav className="p-4 space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-slate-800/60 transition-colors"
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
