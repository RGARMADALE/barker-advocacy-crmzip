import { pgTable, serial, text, varchar, integer, timestamp, boolean, decimal } from 'drizzle-orm/pg-core';

export const leads = pgTable('leads', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  source: varchar('source', { length: 100 }).notNull(),
  stage: varchar('stage', { length: 100 }).default('New Lead'),
  budget: varchar('budget', { length: 100 }).notNull(),
  location: varchar('location', { length: 100 }).notNull(),
  framework: varchar('framework', { length: 100 }).notNull(),
  priority: varchar('priority', { length: 50 }).default('Medium'),
  notes: text('notes'),
  nextAction: varchar('next_action', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const clients = pgTable('clients', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  budget: varchar('budget', { length: 100 }).notNull(),
  priority: varchar('priority', { length: 50 }).default('Medium'),
  status: varchar('status', { length: 100 }).default('Active Search'),
  framework: varchar('framework', { length: 100 }).notNull(),
  occupation: varchar('occupation', { length: 255 }),
  lastContact: timestamp('last_contact'),
  leadId: integer('lead_id'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const deals = pgTable('deals', {
  id: serial('id').primaryKey(),
  clientId: integer('client_id').notNull(),
  property: varchar('property', { length: 255 }).notNull(),
  stage: varchar('stage', { length: 100 }).default('Lead Qualified'),
  price: varchar('price', { length: 50 }).notNull(),
  risk: varchar('risk', { length: 50 }).default('Medium'),
  framework: varchar('framework', { length: 100 }).notNull(),
  nextAction: varchar('next_action', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const tasks = pgTable('tasks', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  priority: varchar('priority', { length: 50 }).default('Medium'),
  dueDate: timestamp('due_date'),
  completed: boolean('completed').default(false),
  assignedTo: varchar('assigned_to', { length: 255 }),
  relatedTo: varchar('related_to', { length: 255 }),
  clientId: integer('client_id'),
  dealId: integer('deal_id'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const calendarEvents = pgTable('calendar_events', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  eventDate: varchar('event_date', { length: 50 }),
  eventTime: varchar('event_time', { length: 50 }),
  eventType: varchar('event_type', { length: 100 }),
  clientId: integer('client_id'),
  leadId: integer('lead_id'),
  dealId: integer('deal_id'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;
export type Deal = typeof deals.$inferSelect;
export type NewDeal = typeof deals.$inferInsert;
export type Task = typeof tasks.$inferSelect;
export type CalendarEvent = typeof calendarEvents.$inferSelect;
