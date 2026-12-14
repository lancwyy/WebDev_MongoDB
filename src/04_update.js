// Exercise 4: Update (updateOne / updateMany)
// Run: npm run ex4   (run ex2 first to reset the data)
import { client, dbName } from './db.js';

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');

    // updateOne + $set: change one field of the first match
    const r1 = await col.updateOne({ name: 'Ben' }, { $set: { score: 85 } });
    console.log('updateOne  -> matched:', r1.matchedCount, 'modified:', r1.modifiedCount);

    // updateMany + $inc: add 5 points to every CSE student
    const r2 = await col.updateMany({ dept: 'CSE' }, { $inc: { score: 5 } });
    console.log('updateMany -> matched:', r2.matchedCount, 'modified:', r2.modifiedCount);

    const cse = await col.find({ dept: 'CSE' }, { projection: { _id: 0, name: 1, score: 1 } }).toArray();
    console.log('CSE after update:', cse);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();

// ── Practice ───────────────────────────────────────────────
// 1. Run this file twice. Why does Ben's score keep changing?
// 2. Move David to the EE department.
// 3. Add a field passed: true to every student with score >= 60.
// 4. updateOne on a name that does not exist: what are matchedCount / modifiedCount?
// Answers: solutions/04_update.js
