// Exercise 6: Todo app ─ Express + MongoDB Atlas
// Run: npm run app   then open http://localhost:3000
// The front end (public/index.html) is complete. Fill in the 4 TODOs below.
// Answers: solutions/todo-server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { ObjectId } from 'mongodb';
import { client, dbName } from '../src/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.use(express.json());                                           // parse JSON body
app.use(express.static(path.join(__dirname, 'public')));           // serve index.html

// Connect once when the server starts, then reuse the same collection
await client.connect();
const todos = client.db(dbName).collection('todos');
console.log('Connected to MongoDB');

// READ: list all todos (newest first)
app.get('/api/todos', async (req, res) => {
  // TODO 1: find all todos, newest first (sort by createdAt, descending)
  const list = [];
  res.json(list);
});

// CREATE: add a todo   body: { "title": "..." }
app.post('/api/todos', async (req, res) => {
  const title = (req.body.title || '').trim();
  if (!title) return res.status(400).json({ error: 'title is required' });

  const doc = { title, done: false, createdAt: new Date() };
  // TODO 2: insert doc into the collection, then reply with the new _id
  const result = { insertedId: null };
  res.status(201).json({ _id: result.insertedId, ...doc });
});

// UPDATE: mark done / not done   body: { "done": true }
app.patch('/api/todos/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'invalid id' });

  // TODO 3: updateOne ─ filter by _id, $set done to Boolean(req.body.done)
  //         hint: _id is an ObjectId, not a string ─ new ObjectId(req.params.id)
  const result = { matchedCount: 0 };
  if (result.matchedCount === 0) return res.status(404).json({ error: 'not found' });
  res.json({ ok: true });
});

// DELETE: remove a todo
app.delete('/api/todos/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'invalid id' });

  // TODO 4: deleteOne by _id
  const result = { deletedCount: 0 };
  if (result.deletedCount === 0) return res.status(404).json({ error: 'not found' });
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
