// Exercise 6 (solution): Todo app ─ Express + MongoDB Atlas
// Run: npm run app   then open http://localhost:3000
// (To run this solution directly: node solutions/todo-server.js)
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { ObjectId } from 'mongodb';
import { client, dbName } from '../src/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.use(express.json());                                           // parse JSON body
app.use(express.static(path.join(__dirname, '../todo-app/public'))); // serve index.html

// Connect once when the server starts, then reuse the same collection
await client.connect();
const todos = client.db(dbName).collection('todos');
console.log('Connected to MongoDB');

// READ: list all todos (newest first)
app.get('/api/todos', async (req, res) => {
  const list = await todos.find({}).sort({ createdAt: -1 }).toArray();
  res.json(list);
});

// CREATE: add a todo   body: { "title": "..." }
app.post('/api/todos', async (req, res) => {
  const title = (req.body.title || '').trim();
  if (!title) return res.status(400).json({ error: 'title is required' });

  const doc = { title, done: false, createdAt: new Date() };
  const result = await todos.insertOne(doc);
  res.status(201).json({ _id: result.insertedId, ...doc });
});

// UPDATE: mark done / not done   body: { "done": true }
app.patch('/api/todos/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'invalid id' });

  const result = await todos.updateOne(
    { _id: new ObjectId(req.params.id) },   // _id is an ObjectId, not a string
    { $set: { done: Boolean(req.body.done) } }
  );
  if (result.matchedCount === 0) return res.status(404).json({ error: 'not found' });
  res.json({ ok: true });
});

// DELETE: remove a todo
app.delete('/api/todos/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'invalid id' });

  const result = await todos.deleteOne({ _id: new ObjectId(req.params.id) });
  if (result.deletedCount === 0) return res.status(404).json({ error: 'not found' });
  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
