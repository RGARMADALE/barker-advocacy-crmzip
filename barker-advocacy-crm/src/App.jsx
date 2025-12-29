import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Home,
  Users,
  User,
  FileText,
  Calendar as CalendarIcon,
  MessageSquare,
  BarChart3,
  Search,
  Plus,
  ChevronRight,
  Phone,
  Mail,
  AlertCircle,
  Clock,
  Target,
  Eye,
  Building2,
  Folder,
  Printer
} from 'lucide-react'
import {
  leads,
  clients,
  deals,
  tasks,
  leadStages,
  pipelineStages,
  generateCalendarEvents
} from './data/sampleData'
import KanbanBoard from './components/KanbanBoard'
import ClientDetailView from './components/ClientDetailView'
import CommunicationsView from './views/CommunicationsView'
import AnalyticsView from './views/AnalyticsView'
import DocumentsView from './views/DocumentsView'
import CalendarView from './views/CalendarView'

// Color helper - fixed for better contrast
const STAT_COLOR_CLASSES = {
  navy: {
    border: 'border-l-indigo-700',
    bg: 'bg-indigo-100',
    iconText: 'text-indigo-700'
  },
  red: {
    border: 'border-l-red-600',
    bg: 'bg-red-100',
    iconText: 'text-red-600'
  },
  amber: {
    border: 'border-l-amber-500',
    bg: 'bg-amber-100',
    iconText: 'text-amber-600'
  },
  green: {
    border: 'border-l-emerald-500',
    bg: 'bg-emerald-100',
    iconText: 'text-emerald-600'
  }
}

const getStatClasses = color => STAT_COLOR_CLASSES[color] || STAT_COLOR_CLASSES.navy

// Dashboard View
function DashboardView() {
  const totalLeads = leads.length
  const activeClients = clients.length
  const activeDeals = deals.length
  const highRiskDeals = deals.filter(d => d.risk === 'High').length
  const urgentTasks = tasks.filter(t => t.due === 'Today' || t.due === new Date().toISOString().split('T')[0])
  const todayStr = new Date().toISOString().split('T')[0]
  const todayEvents = generateCalendarEvents({ date: todayStr }, 'lead').length

  const stats = [
    { label: 'Total Leads', value: totalLeads, icon: User, color: 'navy', description: `${leads.filter(l => l.stage === 'Lost/Unqualified').length} lost/unqualified` },
    { label: 'Active Clients', value: activeClients, icon: Users, color: 'navy', description: 'With open deals' },
    { label: 'Active Deals', value: activeDeals, icon: FileText, color: 'navy', description: `${deals.filter(d => d.stage === 'Completed').length} completed` },
    { label: 'High Risk Deals', value: highRiskDeals, icon: AlertCircle, color: 'red', description: 'Requires attention' },
    { label: "Today's Tasks", value: urgentTasks.length, icon: Clock, color: 'amber', description: 'Due today' },
    { label: "Today's Events", value: todayEvents, icon: CalendarIcon, color: 'green', description: 'Scheduled' }
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map(stat => {
          const { border, bg, iconText } = getStatClasses(stat.color)
          return (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              className={`bg-white rounded-xl shadow-sm p-4 border-l-4 ${border}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-xs font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{stat.description}</p>
                </div>
                <div className={`${bg} p-3 rounded-lg`}>
                  <stat.icon className={`h-5 w-5 ${iconText}`} />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-4 border border-slate-200 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
            <User className="h-5 w-5 text-indigo-700 mr-2" />
            Recent Leads
          </h2>
          <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
            {leads.slice(0, 8).map(lead => (
              <div key={lead.id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-medium text-slate-900">{lead.name}</p>
                  <p className="text-xs text-slate-500">
                    {lead.source} • {lead.location} • {lead.budget} • {lead.framework}
                  </p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  lead.stage === 'Lost/Unqualified' ? 'bg-red-50 text-red-700' :
                  lead.stage === 'Qualified' ? 'bg-emerald-50 text-emerald-700' :
                  'bg-indigo-50 text-indigo-700'
                }`}>
                  {lead.stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
            <Target className="h-5 w-5 text-amber-500 mr-2" />
            Today's Priority Tasks
          </h2>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {urgentTasks.length === 0 ? (
              <p className="text-sm text-slate-500">No urgent tasks today.</p>
            ) : (
              urgentTasks.map(task => (
                <div key={task.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-slate-900">{task.title}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      task.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                      task.priority === 'High' ? 'bg-amber-100 text-amber-800' :
                      'bg-emerald-100 text-emerald-800'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {task.relatedTo} • {task.assignedTo}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Leads View
function LeadsView({ onConvertToClient }) {
  const [localLeads, setLocalLeads] = useState(leads)

  const handleStageChange = (id, newStage) => {
    setLocalLeads(prev => prev.map(lead =>
      lead.id === id ? { ...lead, stage: newStage } : lead
    ))
    
    // Auto-convert to client when reaching "Converted to Client"
    if (newStage === 'Converted to Client') {
      const lead = localLeads.find(l => l.id === id)
      if (lead && !lead.convertedToClientId) {
        onConvertToClient(lead)
      }
    }
  }

  const activeLeads = localLeads.filter(l => l.stage !== 'Lost/Unqualified')
  const lostLeads = localLeads.filter(l => l.stage === 'Lost/Unqualified')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <User className="h-6 w-6 text-indigo-700 mr-2" />
          Lead Management
        </h1>
        <button className="flex items-center bg-amber-400 text-indigo-900 px-3 py-2 rounded-lg text-sm hover:bg-amber-500 font-medium">
          <Plus className="h-4 w-4 mr-1" />
          New Lead
        </button>
      </div>
      
      <KanbanBoard items={activeLeads} stages={leadStages.filter(s => s !== 'Lost/Unqualified')} title="" onStageChange={handleStageChange} />
      
      {/* Lost/Unqualified Section */}
      {lostLeads.length > 0 && (
        <div className="bg-white rounded-xl shadow border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
            <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
            Lost/Unqualified Leads ({lostLeads.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lostLeads.map(lead => (
              <div key={lead.id} className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-slate-900">{lead.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{lead.source} • {lead.location}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded-full font-medium">
                    Lost
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-sm">
                  <p><span className="font-medium text-slate-700">Budget:</span> <span className="text-slate-600">{lead.budget}</span></p>
                  <p><span className="font-medium text-slate-700">Framework:</span> <span className="text-slate-600">{lead.framework}</span></p>
                  {lead.reason && (
                    <div className="mt-2 p-2 bg-white rounded border border-red-200">
                      <p className="text-xs font-medium text-red-700">Reason:</p>
                      <p className="text-xs text-red-600 mt-1">{lead.reason}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Clients View
function ClientsView({ onSelectClient }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <Users className="h-6 w-6 text-indigo-700 mr-2" />
          Client Profiles
        </h1>
        <button className="flex items-center bg-amber-400 text-indigo-900 px-3 py-2 rounded-lg text-sm hover:bg-amber-500 font-medium">
          <Plus className="h-4 w-4 mr-1" />
          New Client
        </button>
      </div>
      <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-indigo-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Client</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Framework</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Contact</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Budget</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Priority</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {clients.map(client => (
              <tr key={client.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-sm text-slate-900">
                  <div className="font-semibold">{client.name}</div>
                  <div className="text-xs text-slate-500">{client.occupation}</div>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-amber-100 text-amber-800">
                    {client.framework}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <div className="flex items-center text-slate-700">
                    <Phone className="h-4 w-4 mr-1 text-indigo-600" />
                    {client.phone}
                  </div>
                  <div className="flex items-center text-xs text-slate-500 mt-1">
                    <Mail className="h-3 w-3 mr-1 text-amber-500" />
                    {client.email}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-indigo-50 text-indigo-800">
                    {client.budget}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    client.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                    client.priority === 'High' ? 'bg-amber-100 text-amber-800' :
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    {client.priority}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-indigo-50 text-indigo-800">
                    {client.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-sm">
                  <button
                    onClick={() => onSelectClient(client)}
                    className="inline-flex items-center text-indigo-700 hover:text-indigo-900 text-sm font-medium"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


// Property Acquisition Pipeline View
function PropertyAcquisitionPipelineView() {
  const [localDeals, setLocalDeals] = useState(deals)

  const handleStageChange = (id, newStage) => {
    setLocalDeals(prev => prev.map(deal =>
      deal.id === id ? { ...deal, stage: newStage } : deal
    ))
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <Building2 className="h-6 w-6 text-indigo-700 mr-2" />
          Property Acquisition Pipeline
        </h1>
        <button className="flex items-center bg-amber-400 text-indigo-900 px-3 py-2 rounded-lg text-sm hover:bg-amber-500 font-medium">
          <Plus className="h-4 w-4 mr-1" />
          New Property Deal
        </button>
      </div>
      <KanbanBoard items={localDeals} stages={pipelineStages} title="Property Acquisition Pipeline" onStageChange={handleStageChange} />
    </div>
  )
}

// Deals Pipeline View
function DealsView() {
  const [localDeals, setLocalDeals] = useState(deals)
  const [selectedDeal, setSelectedDeal] = useState(null)

  const handleStageChange = (id, newStage) => {
    setLocalDeals(prev => prev.map(deal =>
      deal.id === id ? { ...deal, stage: newStage } : deal
    ))
  }

  const handleDealClick = (deal) => {
    setSelectedDeal(deal)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <FileText className="h-6 w-6 text-indigo-700 mr-2" />
          Property Acquisition Pipeline
        </h1>
        <button className="flex items-center bg-amber-400 text-indigo-900 px-3 py-2 rounded-lg text-sm hover:bg-amber-500 font-medium">
          <Plus className="h-4 w-4 mr-1" />
          New Deal
        </button>
      </div>
      
      <KanbanBoard items={localDeals} stages={pipelineStages} title="" onStageChange={handleStageChange} />
      
      {/* Deal Details - shown when deal is clicked */}
      {selectedDeal && (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mt-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{selectedDeal.property}</h2>
              <p className="text-sm text-slate-500 mt-1">
                Client: {clients.find(c => c.id === selectedDeal.clientId)?.name || 'Unknown'} • Framework: {selectedDeal.framework}
              </p>
            </div>
            <button
              onClick={() => setSelectedDeal(null)}
              className="text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Deal Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Price:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Stage:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.stage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Days in Stage:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.daysInStage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Risk Level:</span>
                  <span className={`font-medium ${
                    selectedDeal.risk === 'High' ? 'text-red-600' :
                    selectedDeal.risk === 'Medium' ? 'text-amber-600' :
                    'text-emerald-600'
                  }`}>
                    {selectedDeal.risk}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Next Action:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.nextAction}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Property Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Type:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Bedrooms:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.bedrooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Bathrooms:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.bathrooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Car Spaces:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.car}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Year Built:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.yearBuilt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Body Corporate:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.bodyCorp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Council Rates:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.councilRates}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Last Sale:</span>
                  <span className="font-medium text-slate-900">{selectedDeal.propertyDetails.lastSale}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* All Deals List - clickable */}
      <div className="bg-white rounded-xl shadow border border-slate-200 p-4 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">All Deals</h2>
        <div className="space-y-2">
          {localDeals.map(deal => {
            const client = clients.find(c => c.id === deal.clientId)
            return (
              <div
                key={deal.id}
                onClick={() => handleDealClick(deal)}
                className="p-3 rounded-lg border border-slate-200 hover:border-amber-400 hover:bg-amber-50 cursor-pointer transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-slate-900">{deal.property}</h3>
                    <p className="text-sm text-slate-500 mt-1">Client: {client?.name} • Framework: {deal.framework}</p>
                    <p className="text-sm text-slate-500">Price: {deal.price} • Risk: {deal.risk}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    deal.risk === 'High' ? 'bg-red-100 text-red-800' :
                    deal.risk === 'Medium' ? 'bg-amber-100 text-amber-800' :
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    {deal.stage}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Main App Component
export default function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClient, setSelectedClient] = useState(null)

  const handleConvertToClient = (lead) => {
    // In production, this would create a new client record
    console.log('Converting lead to client:', lead)
    // Auto-generate calendar events
    const events = generateCalendarEvents(lead, 'lead')
    console.log('Generated calendar events:', events)
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar - Fixed color scheme with white text on navy */}
      <motion.aside
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white shadow-xl flex flex-col border-r-2 border-amber-400"
      >
        <div className="p-5 border-b border-indigo-700">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-400 p-2 rounded-lg">
              <Home className="h-6 w-6 text-indigo-900" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Barker Advocacy</div>
              <div className="text-xs text-amber-100">Buyers Agent • Melbourne VIC</div>
            </div>
          </div>
        </div>

        <nav className="mt-4 px-3 space-y-1 flex-1">
          {[
            { icon: Home, label: 'Dashboard', view: 'dashboard' },
            { icon: User, label: 'Leads', view: 'leads' },
            { icon: Users, label: 'Clients', view: 'clients' },
            { icon: FileText, label: 'Deals Pipeline', view: 'deals' },
            { icon: CalendarIcon, label: 'Calendar', view: 'calendar' },
            { icon: MessageSquare, label: 'Communications', view: 'communications' },
            { icon: Folder, label: 'Documents', view: 'documents' },
            { icon: BarChart3, label: 'Analytics', view: 'analytics' }
          ].map(item => (
            <motion.button
              key={item.view}
              whileHover={{ x: 4 }}
              onClick={() => {
                setActiveView(item.view)
                setSelectedClient(null)
              }}
              className={`w-full flex items-center space-x-3 p-2 rounded-lg text-sm ${
                activeView === item.view
                  ? 'bg-amber-400 text-indigo-900 font-semibold'
                  : 'text-white hover:bg-indigo-700/60'
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-700">
          <div className="flex items-center justify-between text-xs text-amber-100">
            <span>Quick Actions</span>
            <Plus className="h-4 w-4" />
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-3 flex items-center justify-between border-b border-slate-200">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder={`Search ${activeView}...`}
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-4 ml-4">
            <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <AlertCircle className="h-5 w-5 text-indigo-700" />
              {deals.filter(d => d.risk === 'High').length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                  {deals.filter(d => d.risk === 'High').length}
                </span>
              )}
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-xs font-bold text-indigo-900">
                AM
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-slate-900">Alex Morgan</p>
                <p className="text-[11px] text-slate-500">Senior Buyers Agent</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 bg-slate-50">
          {selectedClient ? (
            <ClientDetailView client={selectedClient} onBack={() => setSelectedClient(null)} />
          ) : activeView === 'dashboard' ? (
            <DashboardView />
          ) : activeView === 'leads' ? (
            <LeadsView onConvertToClient={handleConvertToClient} />
          ) : activeView === 'clients' ? (
            <ClientsView onSelectClient={setSelectedClient} />
          ) : activeView === 'deals' ? (
            <DealsView />
          ) : activeView === 'calendar' ? (
            <CalendarView />
          ) : activeView === 'communications' ? (
            <CommunicationsView />
          ) : activeView === 'documents' ? (
            <DocumentsView />
          ) : activeView === 'analytics' ? (
            <AnalyticsView />
          ) : (
            <div className="max-w-4xl mx-auto text-center py-10">
              <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                {activeView.charAt(0).toUpperCase() + activeView.slice(1)}
              </h2>
              <p className="text-slate-500">This section is coming soon.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
