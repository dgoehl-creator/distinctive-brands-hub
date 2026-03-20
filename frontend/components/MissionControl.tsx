'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface Task {
  id: string
  title: string
  project: string
  status: 'blocked' | 'in-progress' | 'completed' | 'backlog'
  dueDate?: string
  owner?: string
  blockers?: string[]
  dependencies?: string[]
}

interface Project {
  id: string
  name: string
  status: 'active' | 'paused' | 'archived'
  taskCount: number
}

export default function MissionControl() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const DEMO_PROJECTS: Project[] = [
    { id: 'yamir', name: 'Yamir', status: 'active', taskCount: 8 },
    { id: 'zeneva', name: 'OnlyFans/Zeneva', status: 'active', taskCount: 5 },
    { id: 'planetcure', name: 'PlanetCure', status: 'active', taskCount: 12 },
    { id: 'trading', name: 'Trading', status: 'active', taskCount: 3 },
    { id: 'legal', name: 'Legal', status: 'active', taskCount: 4 },
    { id: 'health', name: 'Health', status: 'active', taskCount: 6 },
    { id: 'realestate', name: 'Real Estate', status: 'active', taskCount: 7 },
  ]

  const DEMO_TASKS: Record<string, Task[]> = {
    yamir: [
      { id: '1', title: 'Release album on Spotify', project: 'yamir', status: 'in-progress', dueDate: '2026-03-25', owner: 'Dave' },
      { id: '2', title: 'Social media strategy update', project: 'yamir', status: 'blocked', blockers: ['Awaiting social insights'], owner: 'Max' },
      { id: '3', title: 'Community Discord setup', project: 'yamir', status: 'backlog', owner: 'Team' },
    ],
    planetcure: [
      { id: '4', title: 'Finish ebook medical review', project: 'planetcure', status: 'in-progress', dueDate: '2026-03-22', owner: 'Dave' },
      { id: '5', title: 'Physician recruitment campaign', project: 'planetcure', status: 'blocked', blockers: ['Awaiting landing page'], owner: 'Max' },
      { id: '6', title: 'Page optimization for conversions', project: 'planetcure', status: 'in-progress', owner: 'Team' },
    ],
  }

  useEffect(() => {
    setLoading(true)
    setProjects(DEMO_PROJECTS)
    if (!selectedProject) {
      setSelectedProject('yamir')
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (selectedProject) {
      setTasks(DEMO_TASKS[selectedProject] || [])
    }
  }, [selectedProject])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-900 text-green-100'
      case 'in-progress':
        return 'bg-blue-900 text-blue-100'
      case 'blocked':
        return 'bg-red-900 text-red-100'
      case 'backlog':
        return 'bg-slate-700 text-slate-100'
      default:
        return 'bg-slate-700 text-slate-100'
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
      {/* Project List */}
      <div className="lg:col-span-1 bg-slate-800 rounded-lg p-4 border border-slate-700">
        <h3 className="text-lg font-bold mb-4">Projects</h3>
        <div className="space-y-2">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className={`w-full text-left px-3 py-2 rounded transition-all ${
                selectedProject === project.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <div className="font-medium">{project.name}</div>
              <div className="text-xs text-slate-400">{project.taskCount} tasks</div>
            </button>
          ))}
        </div>
      </div>

      {/* Tasks View */}
      <div className="lg:col-span-3 bg-slate-800 rounded-lg p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">
            {selectedProject ? projects.find((p) => p.id === selectedProject)?.name : 'Tasks'} Tasks
          </h2>
          <div className="text-sm text-slate-400">{tasks.length} total</div>
        </div>

        <div className="space-y-3">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div
                key={task.id}
                className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-blue-500 transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-lg">{task.title}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(task.status)}`}>
                    {task.status.replace('-', ' ')}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-400">
                  {task.owner && <span>👤 {task.owner}</span>}
                  {task.dueDate && <span>📅 {task.dueDate}</span>}
                </div>

                {task.blockers && task.blockers.length > 0 && (
                  <div className="mt-2 text-sm text-red-400">
                    ⚠️ {task.blockers.join(', ')}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-slate-400 text-center py-8">No tasks yet</div>
          )}
        </div>
      </div>
    </div>
  )
}
