const express = require('express');
const db = require('./db');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World! This is a Notes API starter — see /notes');
});

// List all notes
app.get('/notes', (req, res) => {
  res.json(db.get('notes').value());
});

// Get a single note
app.get('/notes/:id', (req, res) => {
  const note = db.get('notes').find({ id: req.params.id }).value();
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

// Create a note
app.post('/notes', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'text is required' });

  const note = { id: Date.now().toString(), text };
  db.get('notes').push(note).write();
  res.status(201).json(note);
});

// Update a note
app.put('/notes/:id', (req, res) => {
  const { text } = req.body;
  const note = db.get('notes').find({ id: req.params.id });
  if (!note.value()) return res.status(404).json({ error: 'Note not found' });

  note.assign({ text }).write();
  res.json(note.value());
});

// Delete a note
app.delete('/notes/:id', (req, res) => {
  const note = db.get('notes').find({ id: req.params.id }).value();
  if (!note) return res.status(404).json({ error: 'Note not found' });

  db.get('notes').remove({ id: req.params.id }).write();
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
