'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface VerticalMetrics {
  name: string
  revenue: number
  growth: number
  kpis: Record<string, string | number>
}

export default function Analytics() {
  const [verticals, setVerticals] = useState<VerticalMetrics[]>([])
  const [timeSeriesData, setTimeSeriesData] = useState([])
  const [loading, setLoading] = useState(true)

  const DEMO_VERTICALS: VerticalMetrics[] = [
    {
      name: 'Yamir',
      revenue: 2400,
      growth: 12.5,
      kpis: { streams: '48.2K', followers: '12.4K', engagement: '8.3%' },
    },
    {
      name: 'OnlyFans/Zeneva',
      revenue: 8500,
      growth: 34.2,
      kpis: { subscribers: '156', revenue_per_sub: '$54.49', retention: '92%' },
    },
    {
      name: 'PlanetCure',
      revenue: 3200,
      growth: 18.7,
      kpis: { visitors: '6.8K', conversion: '3.2%', revenue_per_visitor: '$0.47' },
    },
    {
      name: 'Trading',
      revenue: 12500,
      growth: 8.2,
      kpis: { portfolio_value: '$485K', ytd_gain: '+$42.3K', win_rate: '58%' },
    },
    {
      name: 'Legal',
      revenue: 0,
      growth: 0,
      kpis: { prospects: '3', in_process: '0', deal_value: '$0' },
    },
    {
      name: 'Health',
      revenue: 0,
      growth: 0,
      kpis: { clinical_trials: '2', subscriptions: '0', pipeline: '5' },
    },
  ]

  const DEMO_TIME_SERIES = [
    { date: '2026-03-15', yamir: 2100, zeneva: 7800, planetcure: 2900, trading: 12000 },
    { date: '2026-03-16', yamir: 2200, zeneva: 8200, planetcure: 3000, trading: 12300 },
    { date: '2026-03-17', yamir: 2300, zeneva: 8400, planetcure: 3100, trading: 12100 },
    { date: '2026-03-18', yamir: 2350, zeneva: 8500, planetcure: 3200, trading: 12500 },
    { date: '2026-03-19', yamir: 2400, zeneva: 8500, planetcure: 3200, trading: 12500 },
  ]

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setVerticals(DEMO_VERTICALS)
      setTimeSeriesData(DEMO_TIME_SERIES)
      setLoading(false)
    }, 500)
  }, [])

  const totalRevenue = verticals.reduce((sum, v) => sum + v.revenue, 0)
  const averageGrowth = (verticals.reduce((sum, v) => sum + v.growth, 0) / verticals.length).toFixed(1)

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-medium mb-1">Total Monthly Revenue</div>
          <div className="text-4xl font-bold text-green-400">${(totalRevenue / 1000).toFixed(1)}K</div>
          <div className="text-sm text-slate-400 mt-2">Across all verticals</div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-medium mb-1">Average Growth</div>
          <div className="text-4xl font-bold text-blue-400">{averageGrowth}%</div>
          <div className="text-sm text-slate-400 mt-2">MoM growth rate</div>
        </div>

        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <div className="text-slate-400 text-sm font-medium mb-1">Active Verticals</div>
          <div className="text-4xl font-bold text-purple-400">{verticals.filter((v) => v.revenue > 0).length}</div>
          <div className="text-sm text-slate-400 mt-2">Generating revenue</div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-6">Revenue Trend (5-day)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={timeSeriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
              }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Legend />
            <Line type="monotone" dataKey="yamir" stroke="#8b5cf6" dot={false} />
            <Line type="monotone" dataKey="zeneva" stroke="#ec4899" dot={false} />
            <Line type="monotone" dataKey="planetcure" stroke="#06b6d4" dot={false} />
            <Line type="monotone" dataKey="trading" stroke="#10b981" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Vertical Performance */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-6">Vertical Performance</h3>
        <div className="space-y-4">
          {verticals.map((vertical) => (
            <div key={vertical.name} className="bg-slate-700 rounded-lg p-4 border border-slate-600">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-bold text-lg">{vertical.name}</h4>
                <div className="flex gap-4">
                  <div>
                    <div className="text-sm text-slate-400">Monthly Revenue</div>
                    <div className="text-xl font-bold text-green-400">${vertical.revenue.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Growth</div>
                    <div className={`text-xl font-bold ${vertical.growth > 0 ? 'text-green-400' : 'text-slate-400'}`}>
                      {vertical.growth > 0 ? '+' : ''}{vertical.growth.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(vertical.kpis).map(([key, value]) => (
                  <div key={key} className="bg-slate-800 rounded p-2">
                    <div className="text-xs text-slate-400 capitalize">{key.replace('_', ' ')}</div>
                    <div className="font-medium text-sm">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
