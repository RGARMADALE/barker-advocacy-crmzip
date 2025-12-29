import React from 'react'
import { Building2, MapPin, DollarSign, ChevronRight } from 'lucide-react'

export default function KanbanBoard({ items, stages, title, onStageChange }) {
  const grouped = stages.reduce((acc, stage) => {
    acc[stage] = items.filter(i => i.stage === stage)
    return acc
  }, {})

  return (
    <div className="bg-white rounded-xl shadow border border-slate-200">
      {title && (
        <div className="px-6 py-4 border-b border-slate-200 bg-indigo-50">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        </div>
      )}

      <div className="overflow-x-auto">
        <div className="flex min-w-full p-4 space-x-4">
          {stages.map(stage => (
            <div
              key={stage}
              className="w-80 bg-slate-50 rounded-lg p-3 flex-shrink-0 border border-slate-200"
            >
              <div className="flex items-center mb-3">
                <div
                  className={`w-3 h-3 rounded-full mr-2 ${
                    stage === 'New Lead'
                      ? 'bg-amber-400'
                      : stage === 'Qualified'
                      ? 'bg-indigo-500'
                      : stage === 'Converted to Client'
                      ? 'bg-emerald-500'
                      : stage === 'Lost/Unqualified'
                      ? 'bg-red-500'
                      : 'bg-indigo-700'
                  }`}
                />
                <h3 className="font-medium text-slate-800">{stage}</h3>
                <span className="ml-2 bg-slate-200 text-slate-700 text-xs font-medium px-2 py-0.5 rounded">
                  {grouped[stage].length}
                </span>
              </div>

              <div className="space-y-3 min-h-[260px]">
                {grouped[stage].map(item => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition-shadow border border-slate-200"
                  >
                    <div className="font-medium text-slate-900">{item.name}</div>
                    {item.property && (
                      <div className="mt-1 text-sm text-slate-600 flex items-center">
                        <Building2 className="h-3 w-3 mr-1 text-indigo-600" />
                        {item.property}
                      </div>
                    )}

                    <div className="mt-2 text-xs text-slate-500 space-y-1">
                      {item.source && (
                        <div className="flex items-center">
                          <span className="font-medium mr-1 text-slate-700">Source:</span>
                          <span className="bg-indigo-50 text-indigo-700 text-xs px-2 py-0.5 rounded">
                            {item.source}
                          </span>
                        </div>
                      )}
                      {item.location && (
                        <div className="flex items-center">
                          <MapPin className="h-3 w-3 mr-1 text-slate-400" />
                          <span className="text-slate-700">{item.location}</span>
                        </div>
                      )}
                      {item.budget && (
                        <div className="flex items-center">
                          <DollarSign className="h-3 w-3 mr-1 text-slate-400" />
                          <span className="text-slate-700">{item.budget}</span>
                        </div>
                      )}
                      {item.nextAction && (
                        <div>
                          <span className="font-medium text-slate-700">Next:</span>{' '}
                          <span className="text-indigo-700">{item.nextAction}</span>
                        </div>
                      )}
                      {item.reason && item.stage === 'Lost/Unqualified' && (
                        <div className="text-xs bg-red-50 text-red-700 p-1 rounded">
                          <span className="font-medium">Reason:</span> {item.reason}
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex justify-between items-center">
                      <div className="flex space-x-1">
                        {stages.indexOf(stage) > 0 && (
                          <button
                            onClick={() =>
                              onStageChange(item.id, stages[stages.indexOf(stage) - 1])
                            }
                            className="p-1 text-slate-400 hover:text-indigo-600"
                            aria-label="Move to previous stage"
                          >
                            <ChevronRight className="h-4 w-4 rotate-180" />
                          </button>
                        )}
                        {stages.indexOf(stage) < stages.length - 1 && (
                          <button
                            onClick={() =>
                              onStageChange(item.id, stages[stages.indexOf(stage) + 1])
                            }
                            className="p-1 text-slate-400 hover:text-indigo-600"
                            aria-label="Move to next stage"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          item.priority === 'Critical'
                            ? 'bg-red-100 text-red-800'
                            : item.priority === 'High'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {item.priority || 'Medium'}
                      </span>
                    </div>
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
