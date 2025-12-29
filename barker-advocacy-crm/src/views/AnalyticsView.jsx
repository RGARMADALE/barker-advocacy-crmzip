import React, { useState } from 'react'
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
import { analytics, pipelineColors } from '../data/sampleData'

export default function AnalyticsView() {
  const [timeRange, setTimeRange] = useState('90days')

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
            title: "Lead Conversion",
            value: `${analytics.leadConversion[analytics.leadConversion.length - 1].rate}%`,
            change: `+${analytics.leadConversion[analytics.leadConversion.length - 1].rate - analytics.leadConversion[0].rate}%`,
            icon: User,
            color: "amber",
            description: `${analytics.leadConversion[0].rate}% 6 months ago`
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
            Deal Volume & Status
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.dealVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#4b5563" />
                <YAxis stroke="#4b5563" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="closed" fill="#1e40af" radius={[4, 4, 0, 0]} name="Completed" />
                <Bar dataKey="active" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Active" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <PieChart className="h-5 w-5 text-indigo-600 mr-2" />
            Risk Distribution
          </h2>
          <div className="h-80 flex items-center justify-center">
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
          </div>
        </div>

        {/* Pipeline Distribution */}
        <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 text-indigo-600 mr-2" />
            Pipeline Distribution
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.pipelineStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#4b5563" />
                <YAxis dataKey="stage" type="category" width={150} stroke="#4b5563" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#1e40af" radius={[0, 4, 4, 0]}>
                  {analytics.pipelineStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pipelineColors[index % pipelineColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lead Sources */}
      <div className="bg-white rounded-xl shadow p-6 border border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
          <PieChart className="h-5 w-5 text-indigo-600 mr-2" />
          Lead Source Performance
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.leadSources}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="source" stroke="#4b5563" />
              <YAxis stroke="#4b5563" />
              <Tooltip
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              />
              <Legend />
              <Bar dataKey="count" fill="#1e40af" radius={[4, 4, 0, 0]} name="Leads Generated" />
              <Bar dataKey="conversion" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Conversion Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
