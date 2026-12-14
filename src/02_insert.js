// Exercise 2: Create (insertOne / insertMany)
// Run: npm run ex2   (safe to run again: it clears the collection first)
import { client, dbName } from './db.js';

const students = [
  { name: 'Amy',    dept: 'CSE', year: 2, score: 88 },
  { name: 'Ben',    dept: 'CSE', year: 2, score: 72 },
  { name: 'Cindy',  dept: 'EE',  year: 3, score: 95 },
  { name: 'David',  dept: 'CSE', year: 1, score: 60 },
  { name: 'Emma',   dept: 'ME',  year: 2, score: 81 },
];

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');

    // Start from a clean collection so every run gives the same result
    await col.deleteMany({});

    // insertMany: add several documents at once
    const many = await col.insertMany(students);
    console.log('insertMany ->', many.insertedCount, 'documents');

    // insertOne: add a single document; MongoDB creates _id automatically
    const one = await col.insertOne({ name: 'Frank', dept: 'EE', year: 1, score: 77 });
    console.log('insertOne  -> _id =', one.insertedId);

    console.log('Total:', await col.countDocuments());
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();

// ── Practice ───────────────────────────────────────────────
// 1. Insert yourself as a student (name, dept, year, score).
// 2. Insert a document with an extra field, e.g. { name: 'Gina', dept: 'CSE',
//    year: 2, score: 90, email: 'gina@ntou.edu.tw' }.
//    Does MongoDB complain? Look at it in Atlas > Browse Collections.
