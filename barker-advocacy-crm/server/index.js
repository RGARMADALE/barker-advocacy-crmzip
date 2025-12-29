import express from 'express';
import cors from 'cors';
import pkg from 'pg';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const { Pool } = pkg;
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Initialize database tables
async function initDB() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        source VARCHAR(100) NOT NULL,
        stage VARCHAR(100) DEFAULT 'New Lead',
        budget VARCHAR(100),
        location VARCHAR(100),
        framework VARCHAR(100),
        priority VARCHAR(50) DEFAULT 'Medium',
        notes TEXT,
        next_action VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS clients (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        budget VARCHAR(100),
        priority VARCHAR(50) DEFAULT 'Medium',
        status VARCHAR(100) DEFAULT 'Active Search',
        framework VARCHAR(100),
        occupation VARCHAR(255),
        last_contact TIMESTAMP,
        lead_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS deals (
        id SERIAL PRIMARY KEY,
        client_id INTEGER NOT NULL,
        property VARCHAR(255) NOT NULL,
        stage VARCHAR(100) DEFAULT 'Lead Qualified',
        price VARCHAR(50),
        risk VARCHAR(50) DEFAULT 'Medium',
        framework VARCHAR(100),
        next_action VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        priority VARCHAR(50) DEFAULT 'Medium',
        due_date TIMESTAMP,
        completed BOOLEAN DEFAULT false,
        assigned_to VARCHAR(255),
        related_to VARCHAR(255),
        client_id INTEGER,
        deal_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Database tables initialized');
  } catch (err) {
    if (!err.message.includes('already exists')) {
      console.error('DB init error:', err.message);
    }
  }
}

// API Routes
app.get('/api/leads', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/leads', async (req, res) => {
  try {
    const { name, email, phone, source, stage, budget, location, framework, priority, notes } = req.body;
    const result = await pool.query(
      'INSERT INTO leads (name, email, phone, source, stage, budget, location, framework, priority, notes) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *',
      [name, email, phone, source, stage || 'New Lead', budget, location, framework, priority || 'Medium', notes]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/clients', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM clients ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/clients', async (req, res) => {
  try {
    const { name, email, phone, budget, status, framework, occupation, priority } = req.body;
    const result = await pool.query(
      'INSERT INTO clients (name, email, phone, budget, status, framework, occupation, priority, last_contact) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CURRENT_TIMESTAMP) RETURNING *',
      [name, email, phone, budget, status || 'Active Search', framework, occupation, priority || 'Medium']
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/deals', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM deals ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/deals', async (req, res) => {
  try {
    const { clientId, property, stage, price, risk, framework } = req.body;
    const result = await pool.query(
      'INSERT INTO deals (client_id, property, stage, price, risk, framework) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [clientId, property, stage || 'Lead Qualified', price, risk || 'Medium', framework]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/deals/:id/stage', async (req, res) => {
  try {
    const { stage } = req.body;
    const result = await pool.query(
      'UPDATE deals SET stage = $1 WHERE id = $2 RETURNING *',
      [stage, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/leads/:id/stage', async (req, res) => {
  try {
    const { stage } = req.body;
    const result = await pool.query(
      'UPDATE leads SET stage = $1 WHERE id = $2 RETURNING *',
      [stage, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tasks', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks WHERE completed = false ORDER BY due_date ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const leads = await pool.query('SELECT COUNT(*) FROM leads');
    const clients = await pool.query('SELECT COUNT(*) FROM clients');
    const deals = await pool.query('SELECT COUNT(*) FROM deals');
    const highRiskDeals = await pool.query('SELECT COUNT(*) FROM deals WHERE risk = $1', ['High']);
    const tasks = await pool.query('SELECT COUNT(*) FROM tasks WHERE completed = false');
    
    res.json({
      leads: parseInt(leads.rows[0].count),
      clients: parseInt(clients.rows[0].count),
      deals: parseInt(deals.rows[0].count),
      highRiskDeals: parseInt(highRiskDeals.rows[0].count),
      tasks: parseInt(tasks.rows[0].count)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
initDB().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
  });
});
