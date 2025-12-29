const API_URL = process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : '';

export const api = {
  async getLeads() {
    const res = await fetch(`${API_URL}/api/leads`);
    if (!res.ok) throw new Error('Failed to fetch leads');
    return res.json();
  },

  async createLead(data) {
    const res = await fetch(`${API_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create lead');
    return res.json();
  },

  async updateLeadStage(id, stage) {
    const res = await fetch(`${API_URL}/api/leads/${id}/stage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage })
    });
    if (!res.ok) throw new Error('Failed to update lead');
    return res.json();
  },

  async getClients() {
    const res = await fetch(`${API_URL}/api/clients`);
    if (!res.ok) throw new Error('Failed to fetch clients');
    return res.json();
  },

  async createClient(data) {
    const res = await fetch(`${API_URL}/api/clients`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create client');
    return res.json();
  },

  async getDeals() {
    const res = await fetch(`${API_URL}/api/deals`);
    if (!res.ok) throw new Error('Failed to fetch deals');
    return res.json();
  },

  async createDeal(data) {
    const res = await fetch(`${API_URL}/api/deals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create deal');
    return res.json();
  },

  async updateDealStage(id, stage) {
    const res = await fetch(`${API_URL}/api/deals/${id}/stage`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage })
    });
    if (!res.ok) throw new Error('Failed to update deal');
    return res.json();
  },

  async getTasks() {
    const res = await fetch(`${API_URL}/api/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
  },

  async getStats() {
    const res = await fetch(`${API_URL}/api/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

  async getCalendarEvents() {
    const res = await fetch(`${API_URL}/api/calendar-events`);
    if (!res.ok) throw new Error('Failed to fetch calendar events');
    return res.json();
  },

  async getCommunications() {
    const res = await fetch(`${API_URL}/api/communications`);
    if (!res.ok) throw new Error('Failed to fetch communications');
    return res.json();
  },

  async getDocuments() {
    const res = await fetch(`${API_URL}/api/documents`);
    if (!res.ok) throw new Error('Failed to fetch documents');
    return res.json();
  },

  async getAnalytics() {
    const res = await fetch(`${API_URL}/api/analytics`);
    if (!res.ok) throw new Error('Failed to fetch analytics');
    return res.json();
  }
};
