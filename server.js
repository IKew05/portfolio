import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, 'data', 'db.json')

const app = express()

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' })) // Increase payload limit to 10MB

// Helper to read DB
const readDB = () => {
  const data = fs.readFileSync(dbPath, 'utf8')
  return JSON.parse(data)
}

// Helper to write DB
const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2))
}

// --- Routes ---

// Get Profile
app.get('/profile', (req, res) => {
  const db = readDB()
  res.json(db.profile)
})

// Update Profile
app.put('/profile', (req, res) => {
  const db = readDB()
  db.profile = req.body
  writeDB(db)
  res.json(db.profile)
})

// Get Courses
app.get('/courses', (req, res) => {
  const db = readDB()
  res.json(db.courses || [])
})

// Add Course
app.post('/courses', (req, res) => {
  const db = readDB()
  const newCourse = { ...req.body, id: Math.random().toString(36).substr(2, 9) }
  if(!db.courses) db.courses = []
  db.courses.push(newCourse)
  writeDB(db)
  res.status(201).json(newCourse)
})

// Update Course
app.put('/courses/:id', (req, res) => {
  const db = readDB()
  const index = db.courses.findIndex(c => c.id === req.params.id)
  if (index !== -1) {
    db.courses[index] = { ...req.body, id: req.params.id }
    writeDB(db)
    res.json(db.courses[index])
  } else {
    res.status(404).json({ error: 'Course not found' })
  }
})

// Delete Course
app.delete('/courses/:id', (req, res) => {
  const db = readDB()
  const index = db.courses.findIndex(c => c.id === req.params.id)
  if (index !== -1) {
    db.courses.splice(index, 1)
    writeDB(db)
    res.json({ success: true })
  } else {
    res.status(404).json({ error: 'Course not found' })
  }
})

// Start server
app.listen(3000, () => {
  console.log('Custom API Server is running on http://localhost:3000')
  console.log('Payload limit set to 10MB to support image uploads!')
})
