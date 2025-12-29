# Barker Advocacy CRM

**Professional Buyer Representation CRM for Melbourne, Victoria, Australia**

A complete, production-ready CRM system specifically designed for buyers agents, combining workflow automation, pipeline management, and comprehensive client tracking.

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ (includes npm)
- macOS, Windows, or Linux

### Installation

1. **Navigate to project directory:**
   ```bash
   cd ~/barker-advocacy-crm
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Automatically opens at http://localhost:3000
   - Or manually navigate to the URL shown in terminal

### Build for Production

```bash
npm run build
npm run preview
```

## ✨ Features

### Core Modules

1. **Dashboard**
   - Real-time statistics and KPIs
   - Recent leads overview
   - Today's priority tasks
   - Quick access to all modules

2. **Lead Management**
   - Kanban board for lead stages
   - Lost/Unqualified section
   - Framework categorization
   - Auto-conversion to client when qualified

3. **Client Profiles**
   - Comprehensive client detail view
   - Financial profile
   - Property requirements (must-haves, nice-to-haves, deal-breakers)
   - Risk assessment
   - Timeline & milestones
   - Document management

4. **Property Acquisition Pipeline**
   - Kanban board for deal stages
   - Clickable deals with detailed information
   - Property details and analysis
   - Risk tracking
   - Linked to clients and original leads

5. **Calendar & Inspections**
   - Auto-generated calendar events
   - Inspection scheduling
   - Task management
   - Print schedule functionality
   - Today's schedule and to-do list

6. **Communications Hub**
   - Email, SMS, and call logging
   - Communication threading
   - Template management
   - Filtering and search
   - Response time tracking

7. **Analytics & Reporting**
   - Win rate tracking
   - Lead conversion metrics
   - Deal volume analysis
   - Risk distribution
   - Pipeline statistics
   - Printable reports

8. **Document Management**
   - Templates library
   - Received documents
   - Shared documents tracking
   - Client document access

## 🎨 Design

### Color Scheme
- **Navy**: Indigo-900/800/700 (primary brand color)
- **Gold**: Amber-400/500/600 (accent color)
- **Text**: White on navy backgrounds for optimal readability
- **Active States**: Amber-400 background with indigo-900 text

### Framework Categories
- First Home Buyer
- Upsizer
- Downsizer
- Investor

## 📊 Pipeline Stages

### Lead Pipeline
1. New Lead
2. Contacted
3. Qualified
4. Converted to Client
5. Lost/Unqualified

### Deal Pipeline
1. Lead Qualified
2. Strategy Session
3. Active Search
4. Property Shortlisted
5. Inspection Completed
6. Offer Submitted
7. Under Contract
8. Completed

## 🔗 Key Integrations

- **Lead to Client**: Automatic conversion when lead reaches "Converted to Client" stage
- **Lead to Deal**: Deals can be linked to original leads via `leadId` field
- **Auto Calendar Events**: Events auto-generate when leads/clients are added (2 days apart)
- **Framework Tracking**: Framework displayed throughout all modules

## 📁 Project Structure

```
barker-advocacy-crm/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── components/
    │   ├── KanbanBoard.jsx
    │   └── ClientDetailView.jsx
    ├── views/
    │   ├── CommunicationsView.jsx
    │   ├── AnalyticsView.jsx
    │   ├── DocumentsView.jsx
    │   └── CalendarView.jsx
    └── data/
        └── sampleData.js
```

## 🛠️ Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data visualization

## 📝 Data Model

All data is currently stored in `src/data/sampleData.js`. In production, this would be replaced with:
- Database (PostgreSQL, MongoDB, etc.)
- API endpoints
- State management (Redux, Zustand, etc.)

## 🎯 Production Readiness

The CRM is structured for easy integration with:
- Backend APIs
- Authentication systems
- Real-time updates
- File storage for documents
- Email/SMS integrations

## 📞 Support

For questions or issues, refer to the code comments or contact the development team.

---

**Barker Advocacy CRM** - Professional Buyer Representation in Melbourne, Victoria, Australia
