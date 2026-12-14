// Exercise 6: Todo app ─ Express + MongoDB Atlas
// Run: npm run app   then open the URL printed in the terminal
// The front end (public/index.html) is complete. Fill in the 4 TODOs below.
// Answers: solutions/todo-server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { ObjectId } from 'mongodb';
import { client, dbName } from '../src/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const port = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json());          // parse JSON body
app.use(express.static(PUBLIC_DIR)); // serve index.html: page and API share ONE origin

// Health check: the page calls this first to make sure it is talking to this server
app.get('/api/health', (req, res) => res.json({ ok: true }));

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
  const title = (req.body?.title || '').trim();
  if (!title) return res.status(400).json({ error: 'title is required' });

  const doc = { title, done: false, createdAt: new Date() };
  // TODO 2: insert doc into the collection, then reply with the new _id
  const result = { insertedId: null };
  res.status(201).json({ _id: result.insertedId, ...doc });
});

// UPDATE: mark done / not done   body: { "done": true }
app.patch('/api/todos/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'invalid id' });

  // TODO 3: updateOne ─ filter by _id, $set done to Boolean(req.body?.done)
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

// Errors thrown in any route end up here and go back to the page as JSON
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

// Express 5 passes startup errors (e.g. port already in use) to this callback,
// so we must check err ─ otherwise we would print a URL that is NOT our server.
app.listen(port, (err) => {
  if (err) {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already used by another program`);
      console.error('(e.g. VS Code Live Preview / Live Server, or a server you started earlier).');
      console.error(`Stop that program, or run on another port: PORT=3001 npm run app`);
    } else {
      console.error('Server failed to start:', err.message);
    }
    process.exit(1);
  }
  console.log(`Server running at ${publicUrl(port)}`);
});

// In GitHub Codespaces, localhost is the cloud machine, not your browser.
// Codespaces sets these two variables, so we can print the forwarded URL instead.
function publicUrl(port) {
  const { CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } = process.env;
  if (CODESPACE_NAME && GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN) {
    return `https://${CODESPACE_NAME}-${port}.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`;
  }
  return `http://localhost:${port}`;
}
