// Barker Advocacy CRM - Production Data Model
// Melbourne, Victoria, Australia

export const leadStages = [
  "New Lead",
  "Contacted", 
  "Qualified",
  "Converted to Client",
  "Lost/Unqualified"
];

export const pipelineStages = [
  "Lead Qualified",
  "Strategy Session",
  "Active Search",
  "Property Shortlisted",
  "Inspection Completed",
  "Offer Submitted",
  "Under Contract",
  "Completed"
];

export const leads = [
  {
    id: 1,
    name: "David Kim",
    source: "Website form",
    date: "2025-12-28",
    stage: "New Lead",
    nextAction: "Initial call",
    priority: "Medium",
    budget: "$800K-1M",
    location: "Melbourne",
    reason: "",
    email: "david.kim@email.com",
    phone: "+61 412 345 678",
    framework: "First Home Buyer",
    notes: "Interested in inner-city apartments",
    convertedToClientId: null
  },
  {
    id: 2,
    name: "Emma Rodriguez",
    source: "Referral",
    date: "2025-12-27",
    stage: "Contacted",
    nextAction: "Strategy session booked",
    priority: "High",
    budget: "$1.2-1.5M",
    location: "Melbourne",
    reason: "",
    email: "emma.r@email.com",
    phone: "+61 423 456 789",
    framework: "Upsizer",
    notes: "Looking to upgrade from current home",
    convertedToClientId: null
  },
  {
    id: 3,
    name: "Thomas Wright",
    source: "Open house",
    date: "2025-12-26",
    stage: "Qualified",
    nextAction: "Budget confirmation",
    priority: "Low",
    budget: "$600-800K",
    location: "Melbourne",
    reason: "",
    email: "thomas.w@email.com",
    phone: "+61 434 567 890",
    framework: "Investor",
    notes: "Seeking rental yield properties",
    convertedToClientId: null
  },
  {
    id: 4,
    name: "Lisa Chen",
    source: "Social media",
    date: "2025-12-25",
    stage: "New Lead",
    nextAction: "Send market report",
    priority: "Low",
    budget: "$1M-1.2M",
    location: "Melbourne",
    reason: "",
    email: "lisa.chen@email.com",
    phone: "+61 445 678 901",
    framework: "Downsizer",
    notes: "Retiring, looking for smaller property",
    convertedToClientId: null
  },
  {
    id: 5,
    name: "Robert Singh",
    source: "Website form",
    date: "2025-12-24",
    stage: "Contacted",
    nextAction: "Property preferences survey",
    priority: "High",
    budget: "$1.5-2M",
    location: "Melbourne",
    reason: "",
    email: "robert.s@email.com",
    phone: "+61 456 789 012",
    framework: "Upsizer",
    notes: "Family growing, need more space",
    convertedToClientId: null
  },
  {
    id: 6,
    name: "Jennifer Lee",
    source: "Referral",
    date: "2025-12-23",
    stage: "Lost/Unqualified",
    nextAction: "",
    priority: "Low",
    budget: "$400-500K",
    location: "Melbourne",
    reason: "Budget too low for target area",
    email: "jennifer.lee@email.com",
    phone: "+61 467 890 123",
    framework: "First Home Buyer",
    notes: "Budget constraints",
    convertedToClientId: null
  },
  {
    id: 7,
    name: "Mark Taylor",
    source: "Open house",
    date: "2025-12-22",
    stage: "Lost/Unqualified",
    nextAction: "",
    priority: "Low",
    budget: "$900K-1.1M",
    location: "Melbourne",
    reason: "Decided to rent instead",
    email: "mark.taylor@email.com",
    phone: "+61 478 901 234",
    framework: "Investor",
    notes: "Changed strategy to renting",
    convertedToClientId: null
  }
];

export const clients = [
  {
    id: 1,
    name: "Sarah Chen",
    email: "sarah.c@email.com",
    phone: "+61 412 345 678",
    budget: "$1.2-1.5M",
    timeframe: "30 days",
    priority: "High",
    status: "Active Search",
    framework: "First Home Buyer",
    strategy: "First-home buyer seeking investment property",
    preferences: ["Water views", "Renovated kitchen", "Close to transport", "Low body corporate fees", "North facing aspect"],
    riskFactors: ["Tight timeframe", "Finance pre-approval pending", "First-time buyer nervousness", "Competitive market in target suburbs"],
    documents: ["Pre-approval letter", "ID documents", "Offer template", "Market analysis report", "Comparable sales data"],
    lastContact: "2025-12-28",
    source: "Website form",
    deals: 2,
    occupation: "Marketing Manager",
    income: "$120K + $15K bonus",
    deposit: "$250K (savings + family gift)",
    financeType: "Principal & Interest",
    lvr: "80%",
    propertyType: ["Apartment", "Townhouse"],
    targetSuburbs: ["Richmond", "South Yarra", "Prahran"],
    mustHaves: ["2+ bedrooms", "Secure parking", "Outdoor space"],
    niceToHaves: ["Gym", "Pool", "Concierge service"],
    dealBreakers: ["Flight path noise", "West facing aspect", "High body corporate"],
    timeline: {
      initialContact: "2025-12-20",
      strategySession: "2025-12-22",
      firstPropertyViewed: "2025-12-24",
      firstOffer: "2025-12-29",
      expectedSettlement: "2026-02-28"
    },
    leadId: null,
    notes: "Very motivated buyer, quick decision maker",
    agent: "Alex Morgan"
  },
  {
    id: 2,
    name: "Michael Torres",
    email: "m.torres@email.com",
    phone: "+61 423 456 789",
    budget: "$2.0-2.5M",
    timeframe: "45 days",
    priority: "Critical",
    status: "Offer Submitted",
    framework: "Upsizer",
    strategy: "Upsizing family home with future investment potential",
    preferences: ["4+ bedrooms", "Outdoor space", "Good school catchment", "Walkable neighborhood", "Modern amenities"],
    riskFactors: ["Competitive market", "Complex finance structure", "Emotional attachment to current home", "Tight settlement overlap"],
    documents: ["Finance approval", "Contract review notes", "Market analysis", "School zoning maps", "Building inspection checklist"],
    lastContact: "2025-12-28",
    source: "Referral",
    deals: 1,
    occupation: "Surgeon",
    income: "$450K + investments",
    deposit: "$650K (equity + savings)",
    financeType: "Interest Only (first year)",
    lvr: "75%",
    propertyType: ["House", "Dual occupancy"],
    targetSuburbs: ["Eastern Suburbs", "North Shore", "Hills District"],
    mustHaves: ["5 bedrooms", "Pool", "Home office", "Double garage"],
    niceToHaves: ["Tennis court", "Wine cellar", "Smart home features"],
    dealBreakers: ["Flood zone", "Heritage restrictions", "Overhead powerlines"],
    timeline: {
      initialContact: "2025-12-15",
      strategySession: "2025-12-18",
      firstPropertyViewed: "2025-12-20",
      firstOffer: "2025-12-28",
      expectedSettlement: "2026-03-15"
    },
    leadId: null,
    notes: "High-value client, requires careful handling",
    agent: "Alex Morgan"
  },
  {
    id: 3,
    name: "Aisha Patel",
    email: "aisha.p@email.com",
    phone: "+61 434 567 890",
    budget: "$800K-1M",
    timeframe: "60 days",
    priority: "Medium",
    status: "Under Contract",
    framework: "Investor",
    strategy: "Investment property for rental income",
    preferences: ["High rental yield", "Low maintenance", "Growth corridor", "Transit-oriented development", "Student accommodation potential"],
    riskFactors: ["Rising interest rates", "Extended settlement period", "Market volatility in target area", "Tenant vacancy risk"],
    documents: ["Building inspection", "Legal advice", "Rental appraisal", "Cash flow projection", "Tax depreciation schedule"],
    lastContact: "2025-12-27",
    source: "Open house",
    deals: 3,
    occupation: "Accountant",
    income: "$95K + rental income $25K",
    deposit: "$200K (savings)",
    financeType: "Principal & Interest",
    lvr: "85%",
    propertyType: ["Apartment", "Studio"],
    targetSuburbs: ["CBD", "University areas", "Transport hubs"],
    mustHaves: ["High yield (>5%)", "Low vacancy rate", "Growth potential"],
    niceToHaves: ["Furnished option", "Building management", "Development potential"],
    dealBreakers: ["Body corporate disputes", "Major capital works planned", "Poor transport links"],
    timeline: {
      initialContact: "2025-12-10",
      strategySession: "2025-12-12",
      firstPropertyViewed: "2025-12-15",
      firstOffer: "2025-12-20",
      expectedSettlement: "2026-02-20"
    },
    leadId: null,
    notes: "Experienced investor, knows what she wants",
    agent: "Taylor Kim"
  },
  {
    id: 4,
    name: "James Wilson",
    email: "jwilson@email.com",
    phone: "+61 445 678 901",
    budget: "$1.5-1.8M",
    timeframe: "90 days",
    priority: "Low",
    status: "Strategy Session",
    framework: "Downsizer",
    strategy: "Downsizing to low-maintenance property",
    preferences: ["Single level", "Garden space", "Proximity to family", "Walkable to amenities", "Community feel"],
    riskFactors: ["Emotional attachment to current home", "Delayed sale of existing property", "Health considerations affecting timeline"],
    documents: ["Financial summary", "Wish list document", "Existing property appraisal", "Moving timeline", "Healthcare proximity map"],
    lastContact: "2025-12-26",
    source: "Website form",
    deals: 1,
    occupation: "Retired Engineer",
    income: "$65K pension + $30K investments",
    deposit: "$450K (equity from current home)",
    financeType: "Principal & Interest",
    lvr: "60%",
    propertyType: ["House", "Villa"],
    targetSuburbs: ["Bayside", "Inner South", "Eastern suburbs near family"],
    mustHaves: ["Single level", "Low maintenance garden", "Proximity to healthcare"],
    niceToHaves: ["Community center", "Visitor parking", "Guest accommodation"],
    dealBreakers: ["Steep hills", "Steps to entry", "Isolated location"],
    timeline: {
      initialContact: "2025-12-23",
      strategySession: "2025-12-26",
      firstPropertyViewed: "2025-12-30",
      firstOffer: "2026-01-15",
      expectedSettlement: "2026-04-30"
    },
    leadId: null,
    notes: "Taking time to make decision, needs gentle guidance",
    agent: "Alex Morgan"
  }
];

export const deals = [
  {
    id: 1,
    clientId: 1,
    property: "123 Oak St, Richmond VIC 3121",
    stage: "Offer Submitted",
    price: "$1.25M",
    daysInStage: 3,
    nextAction: "Contract review by 29 Dec",
    risk: "Medium",
    framework: "First Home Buyer",
    propertyDetails: {
      bedrooms: 2,
      bathrooms: 2,
      car: 1,
      type: "Apartment",
      yearBuilt: 2018,
      bodyCorp: "$850/quarter",
      councilRates: "$1,200/year",
      lastSale: "Oct 2023 - $1.15M"
    },
    leadId: null,
    createdAt: "2025-12-20",
    agent: "Alex Morgan"
  },
  {
    id: 2,
    clientId: 2,
    property: "45 Harbor View, St Kilda VIC 3182",
    stage: "Inspection Completed",
    price: "$2.1M",
    daysInStage: 1,
    nextAction: "Submit offer today",
    risk: "Low",
    framework: "Upsizer",
    propertyDetails: {
      bedrooms: 5,
      bathrooms: 3,
      car: 2,
      type: "House",
      yearBuilt: 2005,
      bodyCorp: "None",
      councilRates: "$2,400/year",
      lastSale: "Jan 2022 - $1.85M"
    },
    leadId: null,
    createdAt: "2025-12-15",
    agent: "Alex Morgan"
  },
  {
    id: 3,
    clientId: 3,
    property: "78 Hilltop Rd, Carlton VIC 3053",
    stage: "Under Contract",
    price: "$895K",
    daysInStage: 14,
    nextAction: "Finance approval due 30 Dec",
    risk: "High",
    framework: "Investor",
    propertyDetails: {
      bedrooms: 1,
      bathrooms: 1,
      car: 1,
      type: "Apartment",
      yearBuilt: 2020,
      bodyCorp: "$950/quarter",
      councilRates: "$1,050/year",
      lastSale: "Mar 2024 - $850K"
    },
    leadId: null,
    createdAt: "2025-12-10",
    agent: "Taylor Kim"
  },
  {
    id: 4,
    clientId: 4,
    property: "210 Coast Rd, Brighton VIC 3186",
    stage: "Property Shortlisted",
    price: "$1.65M",
    daysInStage: 7,
    nextAction: "Schedule inspection",
    risk: "Low",
    framework: "Downsizer",
    propertyDetails: {
      bedrooms: 3,
      bathrooms: 2,
      car: 2,
      type: "House",
      yearBuilt: 1998,
      bodyCorp: "None",
      councilRates: "$1,800/year",
      lastSale: "Jun 2023 - $1.5M"
    },
    leadId: null,
    createdAt: "2025-12-23",
    agent: "Alex Morgan"
  },
  {
    id: 5,
    clientId: 1,
    property: "89 Mountain View, South Yarra VIC 3141",
    stage: "Active Search",
    price: "$1.1M",
    daysInStage: 5,
    nextAction: "Arrange viewing",
    risk: "Low",
    framework: "First Home Buyer",
    propertyDetails: {
      bedrooms: 2,
      bathrooms: 1,
      car: 1,
      type: "Townhouse",
      yearBuilt: 2015,
      bodyCorp: "$650/quarter",
      councilRates: "$950/year",
      lastSale: "Sep 2023 - $980K"
    },
    leadId: null,
    createdAt: "2025-12-24",
    agent: "Alex Morgan"
  }
];

export const calendarEvents = [
  {
    id: 1,
    title: "Inspection: 45 Harbor View",
    date: "2025-12-29",
    time: "14:00",
    type: "inspection",
    clientId: 2,
    dealId: 2,
    notes: "Check for water damage in bathroom, verify parking space assignment",
    status: "scheduled"
  },
  {
    id: 2,
    title: "Strategy Session: David Kim",
    date: "2025-12-30",
    time: "10:00",
    type: "meeting",
    leadId: 1,
    notes: "Initial consultation, budget confirmation, target suburbs discussion",
    status: "scheduled"
  },
  {
    id: 3,
    title: "Offer Deadline: Oak St",
    date: "2025-12-29",
    time: "17:00",
    type: "deadline",
    clientId: 1,
    dealId: 1,
    notes: "Final offer submission for 123 Oak St",
    status: "pending"
  },
  {
    id: 4,
    title: "Finance Follow-up: Aisha",
    date: "2025-12-30",
    time: "15:30",
    type: "task",
    clientId: 3,
    dealId: 3,
    notes: "Confirm finance approval status with broker, prepare for settlement",
    status: "scheduled"
  },
  {
    id: 5,
    title: "Property Viewing: Coast Rd",
    date: "2025-12-31",
    time: "11:00",
    type: "inspection",
    clientId: 4,
    dealId: 4,
    notes: "Focus on accessibility features, garden maintenance requirements",
    status: "scheduled"
  }
];

export const documents = {
  templates: [
    { id: 1, name: "Offer Strategy Template", type: "Template", date: "2025-12-15", downloads: 24, category: "Offers" },
    { id: 2, name: "Property Evaluation Form", type: "Template", date: "2025-12-10", downloads: 18, category: "Evaluation" },
    { id: 3, name: "Client Onboarding Checklist", type: "Template", date: "2025-12-05", downloads: 32, category: "Onboarding" },
    { id: 4, name: "Finance Pre-approval Guide", type: "Template", date: "2025-12-01", downloads: 41, category: "Finance" },
    { id: 5, name: "Investment Property Analysis", type: "Template", date: "2025-11-20", downloads: 27, category: "Analysis" },
    { id: 6, name: "Vendor Questionnaire", type: "Template", date: "2025-11-15", downloads: 19, category: "Due Diligence" }
  ],
  received: [
    { id: 1, name: "Pre-approval Letter - Sarah Chen", client: "Sarah Chen", type: "Finance", date: "2025-12-28", shared: true, clientId: 1 },
    { id: 2, name: "Building Inspection Report", client: "Aisha Patel", type: "Due Diligence", date: "2025-12-27", shared: false, clientId: 3 },
    { id: 3, name: "Contract Review Notes", client: "Michael Torres", type: "Legal", date: "2025-12-28", shared: true, clientId: 2 },
    { id: 4, name: "Financial Summary", client: "James Wilson", type: "Finance", date: "2025-12-26", shared: true, clientId: 4 },
    { id: 5, name: "Rental Appraisal Report", client: "Aisha Patel", type: "Investment", date: "2025-12-27", shared: true, clientId: 3 },
    { id: 6, name: "School Catchment Maps", client: "Michael Torres", type: "Research", date: "2025-12-26", shared: true, clientId: 2 }
  ],
  shared: [
    { id: 1, name: "Property Shortlist - Harbor View", client: "Michael Torres", date: "2025-12-28", views: 3, clientId: 2 },
    { id: 2, name: "Market Analysis Report", client: "Sarah Chen", date: "2025-12-27", views: 5, clientId: 1 },
    { id: 3, name: "Inspection Feedback Form", client: "Aisha Patel", date: "2025-12-26", views: 2, clientId: 3 },
    { id: 4, name: "Comparable Sales Analysis", client: "Sarah Chen", date: "2025-12-28", views: 4, clientId: 1 },
    { id: 5, name: "Property Timeline & Next Steps", client: "James Wilson", date: "2025-12-27", views: 1, clientId: 4 }
  ]
};

export const communications = [
  {
    id: 1,
    clientId: 1,
    type: "Email",
    subject: "Offer strategy for Oak St property",
    date: "2025-12-28",
    time: "09:45",
    preview: "I've prepared the offer strategy with three options based on recent comparable sales...",
    read: true,
    threadId: "thread-1",
    attachments: 2,
    responseTime: "4 hours",
    direction: "outbound"
  },
  {
    id: 2,
    clientId: 2,
    type: "SMS",
    subject: "Inspection reminder",
    date: "2025-12-28",
    time: "16:30",
    preview: "Hi Michael, reminder about tomorrow's inspection at Harbor View at 2PM. Let me know if you need directions!",
    read: false,
    threadId: "thread-2",
    attachments: 0,
    responseTime: "15 mins",
    direction: "outbound"
  },
  {
    id: 3,
    clientId: 3,
    type: "Call",
    subject: "Finance approval update",
    date: "2025-12-28",
    time: "11:20",
    preview: "Discussed lender's requirements for final approval. Aisha to provide additional documents by EOD.",
    read: true,
    threadId: "thread-3",
    attachments: 1,
    responseTime: "Same day",
    direction: "inbound"
  },
  {
    id: 4,
    clientId: 4,
    type: "Email",
    subject: "Market update - Brighton coastal properties",
    date: "2025-12-27",
    time: "14:15",
    preview: "Here are 3 new listings matching your criteria in the coastal suburbs we discussed...",
    read: true,
    threadId: "thread-4",
    attachments: 3,
    responseTime: "2 days",
    direction: "outbound"
  }
];

export const tasks = [
  {
    id: 1,
    title: "Review comparable sales for Sarah",
    due: "2025-12-29",
    priority: "High",
    type: "research",
    relatedTo: "Deal #1",
    assignedTo: "Alex Morgan",
    clientId: 1,
    dealId: 1,
    completed: false
  },
  {
    id: 2,
    title: "Prepare offer strategy for Michael",
    due: "2025-12-29",
    priority: "Critical",
    type: "preparation",
    relatedTo: "Deal #2",
    assignedTo: "Alex Morgan",
    clientId: 2,
    dealId: 2,
    completed: false
  },
  {
    id: 3,
    title: "Follow up with lender for Aisha",
    due: "2025-12-30",
    priority: "Medium",
    type: "followup",
    relatedTo: "Deal #3",
    assignedTo: "Taylor Kim",
    clientId: 3,
    dealId: 3,
    completed: false
  },
  {
    id: 4,
    title: "Call new lead David Kim",
    due: "2025-12-29",
    priority: "High",
    type: "call",
    relatedTo: "Lead #1",
    assignedTo: "Jordan Lee",
    leadId: 1,
    completed: false
  }
];

export const analytics = {
  winRate: { current: 78, previous: 72, trend: "up" },
  avgDaysToClose: { current: 42, previous: 45, trend: "down" },
  avgOfferToAsking: { current: 96.5, previous: 94.2, trend: "up" },
  leadConversion: [
    { month: "Jul", rate: 22 },
    { month: "Aug", rate: 24 },
    { month: "Sep", rate: 26 },
    { month: "Oct", rate: 28 },
    { month: "Nov", rate: 30 },
    { month: "Dec", rate: 32 }
  ],
  dealVolume: [
    { month: "Jul", closed: 5, active: 12 },
    { month: "Aug", closed: 6, active: 14 },
    { month: "Sep", closed: 7, active: 15 },
    { month: "Oct", closed: 8, active: 16 },
    { month: "Nov", closed: 9, active: 18 },
    { month: "Dec", closed: 10, active: 20 }
  ],
  riskDistribution: [
    { name: "High Risk", value: 3, color: "#EF4444" },
    { name: "Medium Risk", value: 5, color: "#F59E0B" },
    { name: "Low Risk", value: 6, color: "#10B981" }
  ],
  pipelineStats: [
    { stage: "Lead Qualified", count: 3 },
    { stage: "Strategy Session", count: 2 },
    { stage: "Active Search", count: 4 },
    { stage: "Property Shortlisted", count: 2 },
    { stage: "Inspection Completed", count: 1 },
    { stage: "Offer Submitted", count: 3 },
    { stage: "Under Contract", count: 2 },
    { stage: "Completed", count: 5 }
  ],
  leadSources: [
    { source: "Website Form", count: 15, conversion: 32 },
    { source: "Referral", count: 8, conversion: 63 },
    { source: "Open House", count: 12, conversion: 25 },
    { source: "Social Media", count: 10, conversion: 20 }
  ],
  clientSatisfaction: [
    { month: "Jul", score: 4.2 },
    { month: "Aug", score: 4.3 },
    { month: "Sep", score: 4.4 },
    { month: "Oct", score: 4.5 },
    { month: "Nov", score: 4.6 },
    { month: "Dec", score: 4.7 }
  ],
  averageCommission: [
    { month: "Jul", amount: 12500 },
    { month: "Aug", amount: 13200 },
    { month: "Sep", amount: 14500 },
    { month: "Oct", amount: 15800 },
    { month: "Nov", amount: 16200 },
    { month: "Dec", amount: 17500 }
  ],
  frameworkDistribution: [
    { framework: "First Home Buyer", count: 8 },
    { framework: "Upsizer", count: 6 },
    { framework: "Downsizer", count: 4 },
    { framework: "Investor", count: 5 }
  ]
};

export const pipelineColors = [
  "#1e3a8a", "#1d4ed8", "#2563eb", "#3b82f6",
  "#60a5fa", "#93c5fd", "#bfdbfe", "#dbeafe"
];

// Helper function to auto-generate calendar events from leads/clients
export const generateCalendarEvents = (leadOrClient, type) => {
  const events = []
  const baseDate = new Date(leadOrClient.date || leadOrClient.timeline?.initialContact || new Date())
  
  if (type === 'lead') {
    // Auto-generate events for leads: Initial call (today), Follow-up (2 days), Strategy session (4 days)
    events.push({
      id: `auto-${leadOrClient.id}-1`,
      title: `Initial Call: ${leadOrClient.name}`,
      date: new Date(baseDate).toISOString().split('T')[0],
      time: "10:00",
      type: "call",
      leadId: leadOrClient.id,
      notes: "Initial consultation call",
      status: "scheduled"
    })
    
    const followUpDate = new Date(baseDate)
    followUpDate.setDate(followUpDate.getDate() + 2)
    events.push({
      id: `auto-${leadOrClient.id}-2`,
      title: `Follow-up: ${leadOrClient.name}`,
      date: followUpDate.toISOString().split('T')[0],
      time: "14:00",
      type: "task",
      leadId: leadOrClient.id,
      notes: "Follow-up on initial conversation",
      status: "scheduled"
    })
    
    const strategyDate = new Date(baseDate)
    strategyDate.setDate(strategyDate.getDate() + 4)
    events.push({
      id: `auto-${leadOrClient.id}-3`,
      title: `Strategy Session: ${leadOrClient.name}`,
      date: strategyDate.toISOString().split('T')[0],
      time: "10:00",
      type: "meeting",
      leadId: leadOrClient.id,
      notes: "Strategy session and qualification",
      status: "scheduled"
    })
  }
  
  if (type === 'client' && leadOrClient.timeline) {
    // Auto-generate events based on client timeline
    Object.entries(leadOrClient.timeline).forEach(([key, value], index) => {
      if (key !== 'expectedSettlement') {
        events.push({
          id: `auto-client-${leadOrClient.id}-${index}`,
          title: `${key.replace(/([A-Z])/g, ' $1').trim()}: ${leadOrClient.name}`,
          date: value,
          time: index === 0 ? "10:00" : index === 1 ? "14:00" : "11:00",
          type: key.includes('Session') ? "meeting" : key.includes('Viewed') ? "inspection" : "task",
          clientId: leadOrClient.id,
          notes: `Milestone: ${key}`,
          status: "scheduled"
        })
      }
    })
  }
  
  return events
}
