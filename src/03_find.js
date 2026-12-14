// Exercise 3: Read (find / findOne, filter, sort, limit, projection)
// Run: npm run ex3   (run ex2 first to load the data)
import { client, dbName } from './db.js';

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');

    // 1) findOne: the first document that matches
    const amy = await col.findOne({ name: 'Amy' });
    console.log('1) findOne Amy:', amy);

    // 2) find + filter: all CSE students
    const cse = await col.find({ dept: 'CSE' }).toArray();
    console.log('2) CSE students:', cse.map((s) => s.name));

    // 3) Comparison operator: score >= 80   ($gt, $gte, $lt, $lte, $ne)
    const high = await col.find({ score: { $gte: 80 } }).toArray();
    console.log('3) score >= 80:', high.map((s) => `${s.name}(${s.score})`));

    // 4) sort + limit: top 3 scores (-1 = descending)
    const top3 = await col.find({}).sort({ score: -1 }).limit(3).toArray();
    console.log('4) Top 3:', top3.map((s) => `${s.name}(${s.score})`));

    // 5) projection: only name and score, hide _id
    const names = await col
      .find({}, { projection: { _id: 0, name: 1, score: 1 } })
      .toArray();
    console.log('5) Projection:', names);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();

// ── Practice ───────────────────────────────────────────────
// 1. Find all 2nd-year students (year: 2).
// 2. Find students whose score is below 75.
// 3. Find 2nd-year CSE students (two conditions in one filter object).
// 4. Find students in EE or ME   hint: { dept: { $in: [...] } }
// 5. Show only the name of the lowest-scoring student.
// Answers: solutions/03_find.js
