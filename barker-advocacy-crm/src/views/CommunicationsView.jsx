import React, { useState, useEffect } from 'react'
import { Mail, Phone, MessageSquare, FileText, Plus, Eye, Download, Filter, Search } from 'lucide-react'
import { api } from '../api'

export default function CommunicationsView() {
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [communications, setCommunications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await api.getCommunications()
      setCommunications(data)
      setLoading(false)
    } catch (err) {
      console.error('Error loading communications:', err)
      setLoading(false)
    }
  }

  const filteredComms = communications.filter(comm => {
    const matchesFilter = filter === 'all' || 
      (filter === 'unread' && !comm.read) ||
      (filter === 'email' && comm.type === 'Email') ||
      (filter === 'sms' && comm.type === 'SMS') ||
      (filter === 'call' && comm.type === 'Call')
    
    const matchesSearch = comm.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comm.preview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comm.client_name?.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const threads = Array.from(new Set(filteredComms.map(c => c.thread_id))).map(threadId => {
    const threadComms = filteredComms.filter(c => c.thread_id === threadId)
    return {
      threadId,
      communications: threadComms,
      latest: threadComms[threadComms.length - 1],
      client: { name: threadComms[0]?.client_name }
    }
  })

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <MessageSquare className="h-7 w-7 text-indigo-700 mr-3" />
          Client Communications Hub
        </h1>
        <div className="flex space-x-3">
          <button className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
            <Mail className="h-4 w-4 mr-2" />
            New Email
          </button>
          <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
            <Phone className="h-4 w-4 mr-2" />
            New Call
          </button>
          <button className="flex items-center bg-amber-400 text-indigo-900 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors text-sm">
            <FileText className="h-4 w-4 mr-2" />
            New Template
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-2">
            {['all', 'unread', 'email', 'sms', 'call'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  filter === f
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search communications..."
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Communication Threads */}
        <div className="space-y-4">
          {loading ? (
            <p className="text-sm text-slate-500">Loading communications...</p>
          ) : threads.length === 0 ? (
            <p className="text-sm text-slate-500">No communications found.</p>
          ) : (
            threads.map(thread => (
              <div
                key={thread.threadId}
                className={`p-4 rounded-lg border ${
                  !thread.latest.read
                    ? 'bg-amber-50 border-l-4 border-amber-400 border-t border-r border-b'
                    : 'bg-white border-slate-200'
                } hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start flex-1">
                    <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center border-2 border-indigo-600 mr-4">
                      <span className="text-indigo-800 font-bold text-lg">
                        {thread.client?.name?.charAt(0) || '?'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-slate-900">{thread.client?.name || 'Unknown Client'}</h3>
                          <p className="text-sm text-slate-500 mt-0.5">{thread.latest.subject}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          thread.latest.type === 'Email' ? 'bg-blue-100 text-blue-800' :
                          thread.latest.type === 'SMS' ? 'bg-green-100 text-green-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {thread.latest.type}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 mb-3">{thread.latest.preview}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                        <div className="flex items-center">
                          <span className="font-medium mr-1">Messages:</span>
                          <span>{thread.communications.length}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium mr-1">Attachments:</span>
                          <span>{thread.communications.reduce((sum, c) => sum + (c.attachments || 0), 0)}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium mr-1">Avg. Response:</span>
                          <span>{thread.latest.response_time || 'N/A'}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium mr-1">Direction:</span>
                          <span className={`px-1.5 py-0.5 rounded ${
                            thread.latest.direction === 'outbound' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {thread.latest.direction === 'outbound' ? 'Outbound' : 'Inbound'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-4 flex-shrink-0">
                    <p className="text-xs font-medium text-slate-500">{thread.latest.comm_date}</p>
                    <p className="text-xs text-slate-500">{thread.latest.comm_time}</p>
                    {!thread.latest.read && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 mt-2">
                        Unread
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Communication Templates */}
      <div className="bg-white rounded-xl shadow border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
          <FileText className="h-5 w-5 text-indigo-600 mr-2" />
          Communication Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "Initial Consultation Follow-up",
            "Property Viewing Summary",
            "Offer Strategy Presentation",
            "Due Diligence Update",
            "Settlement Congratulations",
            "Market Update Newsletter"
          ].map((template, index) => (
            <div
              key={index}
              className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-amber-300 cursor-pointer transition-colors"
            >
              <div className="flex items-center mb-2">
                <FileText className="h-4 w-4 text-amber-500 mr-2" />
                <span className="font-medium text-slate-900">{template}</span>
              </div>
              <p className="text-xs text-slate-500">Click to use this template</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
