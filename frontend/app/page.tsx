'use client'

import { useState, useEffect } from 'react'
import DashboardNav from '@/components/DashboardNav'
import MissionControl from '@/components/MissionControl'
import Analytics from '@/components/Analytics'

export default function Home() {
  const [activeTab, setActiveTab] = useState('mission-control')
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <DashboardNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'mission-control' && <MissionControl />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'operations' && (
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h2 className="text-2xl font-bold mb-4">Operations Center</h2>
              <p className="text-slate-400">Coming soon...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
