// Exercise 5: Delete (deleteOne / deleteMany)
// Run: npm run ex5   (run ex2 first to reset the data)
import { client, dbName } from './db.js';

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');

    console.log('Before:', await col.countDocuments());

    // deleteOne: remove the first match only
    const r1 = await col.deleteOne({ name: 'Frank' });
    console.log('deleteOne  -> deleted:', r1.deletedCount);

    // deleteMany: remove every match   (deleteMany({}) would remove ALL!)
    const r2 = await col.deleteMany({ score: { $lt: 70 } });
    console.log('deleteMany -> deleted:', r2.deletedCount);

    console.log('After:', await col.countDocuments());
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();

// ── Practice ───────────────────────────────────────────────
// 1. Delete all ME students.
// 2. Delete the student with the highest score.
//    hint: find it first (sort + limit), then delete it by its _id.
// Answers: solutions/05_delete.js
