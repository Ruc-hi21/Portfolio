// Express API. On Vercel this file runs as a serverless function;
// locally, server/dev.js imports it and listens on PORT.
import express from 'express'
import { MongoClient } from 'mongodb'

const app = express()
app.use(express.json({ limit: '20kb' }))

let clientPromise
function getDb() {
  const uri = process.env.MONGODB_URI
  if (!uri) return null
  clientPromise ??= new MongoClient(uri).connect()
  return clientPromise.then((c) => c.db(process.env.MONGODB_DB || 'portfolio'))
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, database: Boolean(process.env.MONGODB_URI) })
})

app.post('/api/contact', async (req, res) => {
  const name = String(req.body?.name ?? '').trim()
  const email = String(req.body?.email ?? '').trim()
  const message = String(req.body?.message ?? '').trim()
  const website = String(req.body?.website ?? '') // honeypot field, hidden from people

  if (website) return res.status(200).json({ ok: true })
  if (!name || name.length > 100) return res.status(400).json({ error: 'Add your name (up to 100 characters).' })
  if (!EMAIL.test(email) || email.length > 200) return res.status(400).json({ error: 'Add an email address I can reply to.' })
  if (message.length < 5 || message.length > 3000) return res.status(400).json({ error: 'Write a message between 5 and 3000 characters.' })

  const dbPromise = getDb()
  if (!dbPromise) return res.status(503).json({ error: 'The message box is not connected yet. Email me directly instead.' })

  try {
    const db = await dbPromise
    await db.collection('messages').insertOne({ name, email, message, createdAt: new Date() })
    res.status(201).json({ ok: true })
  } catch (err) {
    console.error('contact insert failed', err)
    clientPromise = undefined
    res.status(500).json({ error: 'Your message could not be saved. Email me directly instead.' })
  }
})

export default app
