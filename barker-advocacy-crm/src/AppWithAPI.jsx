import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Home, Users, User, FileText, Calendar as CalendarIcon, MessageSquare, BarChart3,
  Search, Plus, ChevronRight, Phone, Mail, AlertCircle, Clock, Target, Eye,
  Building2, Folder, Printer, X
} from 'lucide-react'
import { api } from './api'
import KanbanBoard from './components/KanbanBoard'
import ClientDetailView from './components/ClientDetailView'
import CalendarView from './views/CalendarView'
import CommunicationsView from './views/CommunicationsView'
import DocumentsView from './views/DocumentsView'
import AnalyticsView from './views/AnalyticsView'

const STAT_COLOR_CLASSES = {
  navy: { border: 'border-l-indigo-700', bg: 'bg-indigo-100', iconText: 'text-indigo-700' },
  red: { border: 'border-l-red-600', bg: 'bg-red-100', iconText: 'text-red-600' },
  amber: { border: 'border-l-amber-500', bg: 'bg-amber-100', iconText: 'text-amber-600' },
  green: { border: 'border-l-emerald-500', bg: 'bg-emerald-100', iconText: 'text-emerald-600' }
}

const getStatClasses = color => STAT_COLOR_CLASSES[color] || STAT_COLOR_CLASSES.navy

function NewLeadModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', source: '', budget: '', location: '', framework: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ name: '', email: '', phone: '', source: '', budget: '', location: '', framework: '' })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-xl p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-900">New Lead</h2>
          <button onClick={onClose}><X className="h-5 w-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" placeholder="Full Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="email" placeholder="Email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="tel" placeholder="Phone" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Source" required value={formData.source} onChange={(e) => setFormData({...formData, source: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Budget" required value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Location" required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Framework" required value={formData.framework} onChange={(e) => setFormData({...formData, framework: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <button type="submit" className="w-full bg-indigo-700 text-white py-2 rounded-lg font-medium hover:bg-indigo-800">Create Lead</button>
        </form>
      </motion.div>
    </div>
  )
}

function NewClientModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', budget: '', framework: '', status: 'Active Search'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ name: '', email: '', phone: '', budget: '', framework: '', status: 'Active Search' })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-xl p-6 max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-900">New Client</h2>
          <button onClick={onClose}><X className="h-5 w-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" placeholder="Full Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="email" placeholder="Email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="tel" placeholder="Phone" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Budget" required value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Framework" required value={formData.framework} onChange={(e) => setFormData({...formData, framework: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          <button type="submit" className="w-full bg-indigo-700 text-white py-2 rounded-lg font-medium hover:bg-indigo-800">Create Client</button>
        </form>
      </motion.div>
    </div>
  )
}

function DashboardView({ stats, leads, tasks }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, idx) => {
          const { border, bg, iconText } = getStatClasses(stat.color)
          const Icon = stat.icon
          return (
            <motion.div key={idx} whileHover={{ y: -4 }} className={`bg-white rounded-xl shadow-sm p-4 border-l-4 ${border}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-xs font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{stat.description}</p>
                </div>
                <div className={`${bg} p-3 rounded-lg`}>
                  <Icon className={`h-5 w-5 ${iconText}`} />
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
                  <p className="text-xs text-slate-500">{lead.source} • {lead.location} • {lead.budget} • {lead.framework}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${lead.stage === 'Lost/Unqualified' ? 'bg-red-50 text-red-700' : 'bg-indigo-50 text-indigo-700'}`}>
                  {lead.stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
            <Target className="h-5 w-5 text-amber-500 mr-2" />
            Priority Tasks
          </h2>
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {tasks.length === 0 ? (
              <p className="text-sm text-slate-500">No tasks.</p>
            ) : (
              tasks.map(task => (
                <div key={task.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="font-medium text-slate-900 text-sm">{task.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{task.related_to}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function LeadsView({ leads, onStageChange, onNewLead }) {
  const leadStages = ['New Lead', 'Contacted', 'Qualified']
  const activeLeads = leads.filter(l => l.stage !== 'Lost/Unqualified')
  const lostLeads = leads.filter(l => l.stage === 'Lost/Unqualified')

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <User className="h-6 w-6 text-indigo-700 mr-2" />
          Lead Management
        </h1>
        <button onClick={onNewLead} className="flex items-center bg-amber-400 text-indigo-900 px-3 py-2 rounded-lg text-sm hover:bg-amber-500 font-medium">
          <Plus className="h-4 w-4 mr-1" />
          New Lead
        </button>
      </div>
      
      <KanbanBoard items={activeLeads} stages={leadStages} title="" onStageChange={onStageChange} />
      
      {lostLeads.length > 0 && (
        <div className="bg-white rounded-xl shadow border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
            <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
            Lost/Unqualified Leads ({lostLeads.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lostLeads.map(lead => (
              <div key={lead.id} className="p-4 bg-red-50 rounded-lg border border-red-200">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold text-slate-900">{lead.name}</p>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">Lost</span>
                </div>
                <p className="text-xs text-slate-600 mb-3">
                  <span className="font-medium">{lead.source}</span> • {lead.location}
                </p>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-600">Budget:</span>
                    <span className="ml-2 font-medium text-slate-800">{lead.budget}</span>
                  </div>
                  <div>
                    <span className="text-slate-600">Framework:</span>
                    <span className="ml-2 font-medium text-slate-800">{lead.framework}</span>
                  </div>
                  {lead.notes && (
                    <div className="pt-2 border-t border-red-200">
                      <span className="text-slate-600 font-medium">Reason:</span>
                      <p className="text-red-700 font-medium mt-1">{lead.notes}</p>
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

function ClientsView({ clients, onNewClient, onViewClient }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <Users className="h-6 w-6 text-indigo-700 mr-2" />
          Client Profiles
        </h1>
        <button onClick={onNewClient} className="flex items-center bg-amber-400 text-indigo-900 px-3 py-2 rounded-lg text-sm hover:bg-amber-500 font-medium">
          <Plus className="h-4 w-4 mr-1" />
          New Client
        </button>
      </div>
      <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-indigo-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Client</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Framework</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Budget</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {clients.map(client => (
              <tr key={client.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm">
                  <div className="font-semibold text-slate-900">{client.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{client.occupation || 'Professional'}</div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 inline-flex text-xs font-semibold rounded-full bg-amber-100 text-amber-800">
                    {client.framework}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center text-slate-700">
                    <Phone className="h-4 w-4 mr-2 text-slate-400" />
                    {client.phone}
                  </div>
                  <div className="flex items-center text-xs text-slate-500 mt-1">
                    <Mail className="h-3 w-3 mr-2 text-slate-400" />
                    {client.email}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{client.budget}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${
                    client.priority === 'High' ? 'bg-red-100 text-red-800' :
                    client.priority === 'Critical' ? 'bg-red-200 text-red-900' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {client.priority || 'Medium'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-3 py-1 inline-flex text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button 
                    onClick={() => onViewClient(client)}
                    className="flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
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

export default function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [selectedClient, setSelectedClient] = useState(null)
  const [leads, setLeads] = useState([])
  const [clients, setClients] = useState([])
  const [deals, setDeals] = useState([])
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState({})
  const [showNewLeadModal, setShowNewLeadModal] = useState(false)
  const [showNewClientModal, setShowNewClientModal] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [leadsData, clientsData, dealsData, tasksData, statsData] = await Promise.all([
        api.getLeads(),
        api.getClients(),
        api.getDeals(),
        api.getTasks(),
        api.getStats()
      ])
      setLeads(leadsData)
      setClients(clientsData)
      setDeals(dealsData)
      setTasks(tasksData)
      setStats(statsData)
      setLoading(false)
    } catch (err) {
      console.error('Error loading data:', err)
      setLoading(false)
    }
  }

  const handleNewLead = async (formData) => {
    try {
      const newLead = await api.createLead(formData)
      setLeads([newLead, ...leads])
      setShowNewLeadModal(false)
    } catch (err) {
      console.error('Error creating lead:', err)
    }
  }

  const handleNewClient = async (formData) => {
    try {
      const newClient = await api.createClient(formData)
      setClients([newClient, ...clients])
      setShowNewClientModal(false)
    } catch (err) {
      console.error('Error creating client:', err)
    }
  }

  const handleLeadStageChange = async (id, newStage) => {
    try {
      await api.updateLeadStage(id, newStage)
      setLeads(leads.map(l => l.id === id ? {...l, stage: newStage} : l))
    } catch (err) {
      console.error('Error updating lead:', err)
    }
  }

  const handleDealStageChange = async (id, newStage) => {
    try {
      await api.updateDealStage(id, newStage)
      setDeals(deals.map(d => d.id === id ? {...d, stage: newStage} : d))
    } catch (err) {
      console.error('Error updating deal:', err)
    }
  }

  const dashboardStats = [
    { label: 'Total Leads', value: stats.leads || 0, icon: User, color: 'navy', description: 'Active prospects' },
    { label: 'Active Clients', value: stats.clients || 0, icon: Users, color: 'navy', description: 'With open deals' },
    { label: 'Active Deals', value: stats.deals || 0, icon: FileText, color: 'navy', description: 'In pipeline' },
    { label: 'High Risk Deals', value: stats.highRiskDeals || 0, icon: AlertCircle, color: 'red', description: 'Requires attention' },
    { label: "Today's Tasks", value: stats.tasks || 0, icon: Clock, color: 'amber', description: 'Due today' },
    { label: "Today's Events", value: 0, icon: CalendarIcon, color: 'green', description: 'Scheduled' }
  ]

  if (loading) return <div className="flex items-center justify-center h-screen"><p>Loading...</p></div>

  return (
    <div className="flex h-screen bg-slate-50">
      <motion.aside initial={{ x: -260 }} animate={{ x: 0 }} className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white shadow-xl flex flex-col border-r-2 border-amber-400">
        <div className="p-5 border-b border-indigo-700">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-400 p-2 rounded-lg"><Home className="h-6 w-6 text-indigo-900" /></div>
            <div><h1 className="font-bold text-lg">Barker CRM</h1><p className="text-xs text-indigo-200">Melbourne</p></div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'dashboard', icon: Home, label: 'Dashboard' },
            { id: 'leads', icon: User, label: 'Leads' },
            { id: 'clients', icon: Users, label: 'Clients' },
            { id: 'deals', icon: Building2, label: 'Deals Pipeline' },
            { id: 'calendar', icon: CalendarIcon, label: 'Calendar' },
            { id: 'communications', icon: MessageSquare, label: 'Communications' },
            { id: 'documents', icon: Folder, label: 'Documents' },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' }
          ].map(item => (
            <button key={item.id} onClick={() => setActiveView(item.id)} className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition ${activeView === item.id ? 'bg-amber-400 text-indigo-900 font-semibold' : 'text-indigo-100 hover:bg-indigo-700'}`}>
              <item.icon className="h-5 w-5" /><span>{item.label}</span>
            </button>
          ))}
        </nav>
      </motion.aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm p-4 flex items-center justify-between border-b border-slate-200">
          <div className="relative flex-1 max-w-xl"><Search className="h-5 w-5 absolute left-3 top-3 text-slate-400" /><input type="text" placeholder="Search dashboard..." className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg" /></div>
          <div className="flex items-center space-x-4"><div className="w-10 h-10 bg-indigo-700 rounded-full flex items-center justify-center text-white font-bold">AM</div></div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {activeView === 'dashboard' && <DashboardView stats={dashboardStats} leads={leads} tasks={tasks} />}
          {activeView === 'leads' && <LeadsView leads={leads} onStageChange={handleLeadStageChange} onNewLead={() => setShowNewLeadModal(true)} />}
          {activeView === 'clients' && !selectedClient && <ClientsView clients={clients} onNewClient={() => setShowNewClientModal(true)} onViewClient={setSelectedClient} />}
          {activeView === 'clients' && selectedClient && <ClientDetailView client={selectedClient} onBack={() => setSelectedClient(null)} />}
          {activeView === 'deals' && <div><h1 className="text-2xl font-bold mb-4">Deals Pipeline</h1><KanbanBoard items={deals} stages={['Lead Qualified', 'Strategy Session', 'Active Search', 'Property Shortlisted', 'Inspection Completed', 'Offer Submitted', 'Under Contract', 'Completed']} title="" onStageChange={handleDealStageChange} /></div>}
          {activeView === 'calendar' && <CalendarView />}
          {activeView === 'communications' && <CommunicationsView />}
          {activeView === 'documents' && <DocumentsView />}
          {activeView === 'analytics' && <AnalyticsView />}
        </main>
      </div>

      <NewLeadModal isOpen={showNewLeadModal} onClose={() => setShowNewLeadModal(false)} onSubmit={handleNewLead} />
      <NewClientModal isOpen={showNewClientModal} onClose={() => setShowNewClientModal(false)} onSubmit={handleNewClient} />
    </div>
  )
}
