import React from 'react'
import {
  Mail,
  Phone,
  MapPin,
  DollarSign,
  Clock,
  FileText,
  Star,
  CheckCircle2,
  X,
  ThumbsUp,
  AlertCircle,
  Eye,
  Target,
  Building2,
  User,
  Calendar as CalendarIcon
} from 'lucide-react'

export default function ClientDetailView({ client, onBack }) {
  if (!client) return null

  // Provide default data for fields not yet in database
  const defaultData = {
    strategy: 'First-home buyer seeking investment property',
    mustHaves: ['2+ bedrooms', 'Secure parking', 'Outdoor space'],
    niceToHaves: ['Gym', 'Pool', 'Concierge service'],
    dealBreakers: ['Flight path noise', 'West facing aspect', 'High body corporate'],
    riskFactors: ['Tight timeframe', 'Finance pre-approval pending', 'First-time buyer nervousness', 'Competitive market in target suburbs'],
    timeline: {
      initialContact: '2025-12-20',
      strategySession: '2025-12-22',
      firstPropertyViewed: '2025-12-24',
      firstOffer: '2025-12-29',
      expectedSettlement: '2026-02-28'
    },
    income: '$120K + $15K bonus',
    deposit: '$250K (savings + family gift)',
    financeType: 'Principal & Interest',
    lvr: '80%',
    timeframe: '30 days',
    propertyType: ['Apartment', 'Townhouse'],
    targetSuburbs: ['Richmond', 'South Yarra', 'Prahran'],
    documents: ['Pre-approval letter', 'ID documents', 'Offer template', 'Market analysis report', 'Comparable sales data'],
    notes: 'Very motivated buyer, quick decision maker',
    deals: 2
  }

  const displayClient = { ...defaultData, ...client }

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-indigo-700 to-indigo-900">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-amber-400 flex items-center justify-center text-indigo-900 font-bold text-lg">
                {client.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{client.name}</h2>
                <div className="mt-1 flex items-center text-amber-100 text-sm">
                  <User className="h-4 w-4 mr-1" />
                  <span>{client.occupation || 'Professional'}</span>
                  <span className="mx-2">•</span>
                  <span className="px-2 py-0.5 bg-amber-400/20 text-amber-100 rounded text-xs font-medium">
                    {client.framework}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center text-amber-100 text-sm">
              <Mail className="h-4 w-4 mr-1" />
              <span>{client.email}</span>
              <span className="mx-2">•</span>
              <Phone className="h-4 w-4 mr-1" />
              <span>{client.phone}</span>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              client.priority === "Critical" ? "bg-red-900/50 text-red-200" :
              client.priority === "High" ? "bg-amber-900/50 text-amber-200" :
              "bg-emerald-900/50 text-emerald-200"
            }`}>
              {client.priority || 'Medium'} Priority
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-indigo-800/50 text-indigo-100">
              {client.status}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Strategy */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-2">
              <Star className="h-5 w-5 text-amber-500 mr-2" />
              Buying Strategy & Goals
            </h3>
            <p className="text-slate-700 pl-7 bg-amber-50 p-4 rounded-lg border-l-4 border-amber-400">
              {displayClient.strategy}
            </p>
          </div>

          {/* Property Requirements */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
              <MapPin className="h-5 w-5 text-indigo-600 mr-2" />
              Property Requirements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
              <div>
                <h4 className="font-medium text-slate-900 flex items-center mb-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-1" />
                  Must Haves
                </h4>
                <ul className="space-y-1">
                  {displayClient.mustHaves.map((item, index) => (
                    <li key={index} className="flex items-start text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 flex items-center mb-2">
                  <ThumbsUp className="h-4 w-4 text-amber-500 mr-1" />
                  Nice to Haves
                </h4>
                <ul className="space-y-1">
                  {displayClient.niceToHaves.map((item, index) => (
                    <li key={index} className="flex items-start text-sm text-slate-700">
                      <ThumbsUp className="h-4 w-4 text-amber-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-2">
                <h4 className="font-medium text-slate-900 flex items-center mb-2">
                  <X className="h-4 w-4 text-red-500 mr-1" />
                  Deal Breakers
                </h4>
                <ul className="space-y-1">
                  {displayClient.dealBreakers.map((item, index) => (
                    <li key={index} className="flex items-start text-sm text-slate-700">
                      <X className="h-4 w-4 text-red-500 mt-0.5 mr-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Risk Assessment */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              Risk Assessment
            </h3>
            <div className="pl-7 space-y-3">
              {displayClient.riskFactors.map((risk, index) => (
                <div key={index} className="bg-red-50 p-3 rounded-lg border-l-4 border-red-500">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="font-medium text-slate-800">{risk}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
              <Clock className="h-5 w-5 text-indigo-600 mr-2" />
              Timeline & Milestones
            </h3>
            <div className="pl-7 relative border-l-2 border-indigo-200">
              {Object.entries(displayClient.timeline).map(([key, value], index) => (
                <div key={index} className="mb-4 relative">
                  <span className="absolute -left-4 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-indigo-900 font-bold text-sm">
                    {index + 1}
                  </span>
                  <div className="ml-6 bg-white p-3 rounded-lg shadow-sm border border-indigo-100">
                    <p className="font-medium text-slate-900 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </p>
                    <p className="text-indigo-600 font-medium mt-1">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Financial Profile */}
          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Financial Profile</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-500">Annual Income</p>
                <p className="font-medium text-indigo-800">{displayClient.income}</p>
              </div>
              <div>
                <p className="text-slate-500">Available Deposit</p>
                <p className="font-medium text-indigo-800">{displayClient.deposit}</p>
              </div>
              <div>
                <p className="text-slate-500">Finance Type</p>
                <p className="font-medium text-indigo-800">{displayClient.financeType}</p>
              </div>
              <div>
                <p className="text-slate-500">LVR</p>
                <p className="font-medium text-indigo-800">{displayClient.lvr}</p>
              </div>
              <div>
                <p className="text-slate-500">Budget Range</p>
                <p className="font-medium text-indigo-800">{client.budget}</p>
              </div>
              <div>
                <p className="text-slate-500">Timeframe</p>
                <p className="font-medium text-indigo-800">{displayClient.timeframe}</p>
              </div>
            </div>
          </div>

          {/* Property Preferences */}
          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Property Preferences</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-500">Property Types</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {displayClient.propertyType.map((type, index) => (
                    <span key={index} className="px-2 py-0.5 bg-amber-100 text-amber-800 text-xs rounded-full">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-slate-500">Target Suburbs</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {displayClient.targetSuburbs.map((suburb, index) => (
                    <span key={index} className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-xs rounded-full">
                      {suburb}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
              <FileText className="h-5 w-5 text-slate-600 mr-2" />
              Documents ({displayClient.documents.length})
            </h3>
            <div className="space-y-2">
              {displayClient.documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200">
                  <span className="text-sm font-medium text-slate-800">{doc}</span>
                  <Eye className="h-4 w-4 text-indigo-600 cursor-pointer hover:text-amber-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Success Metrics */}
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center mb-3">
              <Target className="h-5 w-5 text-amber-600 mr-2" />
              Success Metrics
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Client Satisfaction</span>
                <span className="font-medium text-amber-700">4.8/5.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Target Completion</span>
                <span className="font-medium text-amber-700">{displayClient.timeline.expectedSettlement}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Properties Reviewed</span>
                <span className="font-medium text-amber-700">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Active Deals</span>
                <span className="font-medium text-amber-700">{displayClient.deals || 0}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {displayClient.notes && (
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">Agent Notes</h3>
              <p className="text-sm text-slate-700">{displayClient.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 bg-indigo-50 border-t border-indigo-100 flex justify-between items-center">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-indigo-300 rounded-lg text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
        >
          ← Back to Clients
        </button>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-amber-400 text-indigo-900 rounded-lg hover:bg-amber-500 transition-colors text-sm font-medium">
            <FileText className="h-4 w-4 mr-1" />
            Generate Report
          </button>
          <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
            <Mail className="h-4 w-4 mr-1" />
            Contact Client
          </button>
        </div>
      </div>
    </div>
  )
}
