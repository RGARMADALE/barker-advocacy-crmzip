import React, { useState, useEffect } from 'react'
import {
  Calendar as CalendarIcon,
  Clock,
  Printer,
  ChevronRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { api } from '../api'

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [allEvents, setAllEvents] = useState([])
  const [todayTasks, setTodayTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [eventsData, tasksData] = await Promise.all([api.getCalendarEvents(), api.getTasks()])
      setAllEvents(eventsData)
      setTodayTasks(tasksData)
      setLoading(false)
    } catch (err) {
      console.error('Error loading calendar data:', err)
      setLoading(false)
    }
  }

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
  const today = new Date()
  const todayStr = today.toISOString().split('T')[0]

  const days = []
  // Previous month days
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate()
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({
      date: prevMonthDays - i,
      month: currentMonth === 0 ? 11 : currentMonth - 1,
      year: currentMonth === 0 ? currentYear - 1 : currentYear,
      currentMonth: false
    })
  }
  // Current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      date: i,
      month: currentMonth,
      year: currentYear,
      currentMonth: true,
      isToday: i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()
    })
  }
  // Next month filler
  const remaining = (7 - (days.length % 7)) % 7
  for (let i = 1; i <= remaining; i++) {
    days.push({
      date: i,
      month: currentMonth === 11 ? 0 : currentMonth + 1,
      year: currentMonth === 11 ? currentYear + 1 : currentYear,
      currentMonth: false
    })
  }

  const getEventsForDay = (day) => {
    const dateStr = `${day.year}-${String(day.month + 1).padStart(2, '0')}-${String(day.date).padStart(2, '0')}`
    return allEvents.filter(e => e.event_date === dateStr)
  }

  const todayEvents = allEvents.filter(e => e.event_date === todayStr)

  const printSchedule = () => {
    if (typeof window === 'undefined') return
    
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Barker Advocacy CRM - Today's Schedule</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #1e3a8a; padding-bottom: 20px; }
            .header h1 { color: #1e3a8a; margin: 0; }
            .header h2 { color: #f59e0b; margin: 5px 0 0 0; }
            .section { margin-bottom: 30px; }
            .section-title { background-color: #1e3a8a; color: white; padding: 8px 15px; border-radius: 4px; margin-bottom: 15px; font-size: 16px; }
            .event, .task { border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; margin-bottom: 10px; background-color: #f8fafc; }
            .event-time, .task-due { font-weight: bold; color: #1e3a8a; margin-bottom: 5px; font-size: 14px; }
            .event-title, .task-title { font-size: 16px; color: #1e40af; margin-bottom: 5px; }
            .event-details, .task-details { color: #4b5563; font-size: 14px; line-height: 1.4; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Barker Advocacy CRM</h1>
            <h2>Today's Schedule: ${new Date().toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h2>
          </div>
          <div class="section">
            <div class="section-title">📅 Today's Calendar Events</div>
            ${todayEvents.length > 0 ? todayEvents.map(event => `
              <div class="event">
                <div class="event-time">${event.event_time} - ${event.title}</div>
                <div class="event-details">${event.notes || 'No additional notes'}</div>
              </div>
            `).join('') : '<div class="event-details">No scheduled events for today</div>'}
          </div>
          <div class="section">
            <div class="section-title">✅ Today's Tasks</div>
            ${todayTasks.length > 0 ? todayTasks.map(task => `
              <div class="task">
                <div class="task-due">Due: ${task.due_date ? new Date(task.due_date).toLocaleDateString() : 'N/A'} | Priority: ${task.priority}</div>
                <div class="task-title">${task.title}</div>
                <div class="task-details">Related to: ${task.related_to} | Assigned to: ${task.assigned_to}</div>
              </div>
            `).join('') : '<div class="event-details">No tasks due today</div>'}
          </div>
        </body>
      </html>
    `
    
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(printContent)
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center">
          <CalendarIcon className="h-7 w-7 text-indigo-700 mr-3" />
          Inspections & Tasks Calendar
        </h1>
        <button
          onClick={printSchedule}
          className="flex items-center bg-amber-400 text-indigo-900 px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors text-sm font-medium"
        >
          <Printer className="h-4 w-4 mr-2" />
          Print Today's Schedule
        </button>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-xl shadow border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Calendar View</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                if (currentMonth === 0) {
                  setCurrentMonth(11)
                  setCurrentYear(currentYear - 1)
                } else {
                  setCurrentMonth(currentMonth - 1)
                }
              }}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-full"
              aria-label="Previous month"
            >
              <ChevronRight className="h-5 w-5 rotate-180" />
            </button>
            <span className="font-medium text-slate-800 min-w-[200px] text-center">
              {new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' })} {currentYear}
            </span>
            <button
              onClick={() => {
                if (currentMonth === 11) {
                  setCurrentMonth(0)
                  setCurrentYear(currentYear + 1)
                } else {
                  setCurrentMonth(currentMonth + 1)
                }
              }}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-full"
              aria-label="Next month"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 divide-x divide-slate-200 border-t border-slate-200">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center py-2 bg-indigo-50 font-medium text-xs text-indigo-700">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-slate-200">
          {days.map((day, index) => {
            const dayEvents = getEventsForDay(day)
            return (
              <div
                key={index}
                className={`min-h-[100px] p-2 ${
                  !day.currentMonth ? 'bg-slate-50' :
                  day.isToday ? 'bg-amber-50 border-2 border-amber-300' : 'bg-white'
                }`}
              >
                <div className={`text-right text-sm font-medium ${
                  day.isToday ? 'text-amber-800 font-bold' :
                  day.currentMonth ? 'text-slate-900' : 'text-slate-400'
                }`}>
                  {day.date}
                </div>
                <div className="mt-1 space-y-1 max-h-[70px] overflow-y-auto">
                  {dayEvents.slice(0, 3).map(event => (
                    <div
                      key={event.id}
                      className={`text-xs p-1 rounded ${
                        event.event_type === 'inspection' ? 'bg-blue-100 text-blue-800' :
                        event.event_type === 'deadline' ? 'bg-red-100 text-red-800' :
                        event.event_type === 'task' ? 'bg-amber-100 text-amber-800' :
                        'bg-indigo-100 text-indigo-800'
                      }`}
                    >
                      <div className="font-medium">{event.event_time}</div>
                      <div className="truncate">{event.title}</div>
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-xs text-slate-500">+{dayEvents.length - 3} more</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Today's Tasks */}
      <div className="bg-white rounded-xl shadow border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Today's Tasks</h2>
        <div className="space-y-3">
          {todayTasks.length === 0 ? (
            <p className="text-sm text-slate-500">No tasks due today.</p>
          ) : (
            todayTasks.map(task => (
              <div key={task.id} className="flex items-start p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className={`mt-1 mr-3 w-2 h-full rounded ${
                  task.priority === 'Critical' ? 'bg-red-500' :
                  task.priority === 'High' ? 'bg-amber-500' :
                  'bg-blue-400'
                }`} />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="font-medium text-slate-900">{task.title}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      task.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                      task.priority === 'High' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {task.related_to} • {task.assigned_to}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
