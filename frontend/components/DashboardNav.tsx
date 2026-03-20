'use client'

interface DashboardNavProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export default function DashboardNav({ activeTab, setActiveTab }: DashboardNavProps) {
  const tabs = [
    { id: 'mission-control', label: 'Mission Control', icon: '🎯' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'operations', label: 'Operations', icon: '⚙️' },
  ]

  return (
    <nav className="fixed top-0 w-full bg-slate-950 border-b border-slate-700 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🦾</span>
            <h1 className="text-2xl font-bold">Distinctive Brands Hub</h1>
          </div>
          <div className="text-sm text-slate-400">Mission Control v1.0</div>
        </div>

        <div className="flex gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
