import React, { useState, useEffect } from 'react'
import {
  BarChart3,
  TrendingUp,
  Clock,
  User,
  DollarSign,
  Printer,
  Download,
  PieChart,
  LineChart
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart as RechartsLineChart,
  Line
} from 'recharts'
import { api } from '../api'

const pipelineColors = [
  '#1e3a8a', '#1d4ed8', '#2563eb', '#3b82f6',
  '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'
]

export default function AnalyticsView() {
  const [timeRange, setTimeRange] = useState('90days')
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await api.getAnalytics()
      setAnalytics(data)
      setLoading(false)
    } catch (err) {
      console.error('Error loading analytics:', err)
      setLoading(false)
    }
  }

  if (loading || !analytics) {
    return <p className="text-sm text-slate-500">Loading analytics...</p>
  }

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  const COLORS = ['#1e3a8a', '#3b82f6', '#60a5fa', '#93c5fd']

  return (
    <div className="max-w-7xl mx-auto space-y-8 print:space-y-4">
      <div className="flex justify-between items-center print:hidden">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <BarChart3 className="h-7 w-7 text-indigo-700 mr-3" />
          Performance Analytics
        </h1>
        <div className="flex space-x-2">
          {['30days', '90days', 'ytd'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 text-sm rounded-md ${
                timeRange === range
                  ? 'bg-amber-400 text-indigo-900 font-medium'
                  : 'border border-slate-300 hover:bg-slate-50'
              }`}
            >
              {range === '30days' ? 'Last 30 Days' : range === '90days' ? 'Last 90 Days' : 'YTD'}
            </button>
          ))}
          <button
            onClick={handlePrint}
            className="flex items-center px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50"
          >
            <Printer className="h-4 w-4 mr-1" />
            Print Report
          </button>
          <button className="flex items-center px-3 py-1 text-sm border border-slate-300 rounded-md hover:bg-slate-50">
            <Download className="h-4 w-4 mr-1" />
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: "Win Rate",
            value: `${analytics.winRate.current}%`,
            change: `+${analytics.winRate.current - analytics.winRate.previous}%`,
            icon: TrendingUp,
            color: "emerald",
            description: `${analytics.winRate.previous}% last quarter`
          },
          {
            title: "Avg. Days to Close",
            value: analytics.avgDaysToClose.current.toString(),
            change: `${analytics.avgDaysToClose.current - analytics.avgDaysToClose.previous}`,
            icon: Clock,
            color: "blue",
            description: `${analytics.avgDaysToClose.previous} days last quarter`
          },
          {
            title: "Active Deals",
            value: analytics.activeDeals?.toString() || '0',
            change: `+${analytics.activeDeals || 0}`,
            icon: User,
            color: "amber",
            description: `${analytics.totalDeals || 0} completed`
          },
          {
            title: "Avg. Offer to Asking",
            value: `${analytics.avgOfferToAsking.current}%`,
            change: `+${(analytics.avgOfferToAsking.current - analytics.avgOfferToAsking.previous).toFixed(1)}%`,
            icon: DollarSign,
            color: "indigo",
            description: `${analytics.avgOfferToAsking.previous}% last quarter`
          }
        ].map((kpi, index) => (
          <div key={index} className="bg-white rounded-xl shadow p-6 border border-slate-200">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{kpi.title}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{kpi.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    kpi.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {kpi.change}
                  </span>
                  <span className="ml-2 text-xs text-slate-500">{kpi.description}</span>
                </div>
              </div>
              <div className={`p-3 bg-${kpi.color}-100 rounded-lg`}>
                <kpi.icon className={`h-6 w-6 text-${kpi.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lead Conversion Rate */}
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <LineChart className="h-5 w-5 text-indigo-600 mr-2" />
            Lead Conversion Rate (6 Months)
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsLineChart data={analytics.leadConversion}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#1e40af"
                  strokeWidth={3}
                  dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }}
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deal Volume */}
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 text-indigo-600 mr-2" />
            Deal Summary
          </h2>
          <div className="h-80 flex flex-col justify-center items-center">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-indigo-700">{analytics.totalDeals || 0}</p>
                <p className="text-sm text-slate-500 mt-1">Completed Deals</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-blue-600">{analytics.activeDeals || 0}</p>
                <p className="text-sm text-slate-500 mt-1">Active Deals</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-amber-600">{(analytics.totalDeals || 0) + (analytics.activeDeals || 0)}</p>
                <p className="text-sm text-slate-500 mt-1">Total Deals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <PieChart className="h-5 w-5 text-indigo-600 mr-2" />
            Risk Distribution
          </h2>
          <div className="h-80 flex items-center justify-center">
            {analytics.riskDistribution && analytics.riskDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={analytics.riskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {analytics.riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-slate-500">No risk data available</p>
            )}
          </div>
        </div>

      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Lead Conversion</h2>
          <p className="text-4xl font-bold text-indigo-700">{analytics.leadConversion || 0}</p>
          <p className="text-sm text-slate-500 mt-2">Leads converted to clients</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Deal Efficiency</h2>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-2xl font-bold text-emerald-600">{analytics.winRate.current}%</p>
              <p className="text-xs text-slate-500">Win Rate</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{analytics.avgDaysToClose.current} days</p>
              <p className="text-xs text-slate-500">Avg. Close Time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
