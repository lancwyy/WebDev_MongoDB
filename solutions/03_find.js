// Solutions: Exercise 3 practice (Read)
// Run: node solutions/03_find.js
import { client, dbName } from '../src/db.js';

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');
    const show = { projection: { _id: 0, name: 1, dept: 1, year: 1, score: 1 } };

    // 1. All 2nd-year students
    console.log('1)', await col.find({ year: 2 }, show).toArray());

    // 2. Score below 75
    console.log('2)', await col.find({ score: { $lt: 75 } }, show).toArray());

    // 3. 2nd-year CSE students: several fields in one filter = AND
    console.log('3)', await col.find({ dept: 'CSE', year: 2 }, show).toArray());

    // 4. EE or ME students
    console.log('4)', await col.find({ dept: { $in: ['EE', 'ME'] } }, show).toArray());

    // 5. Name of the lowest-scoring student
    const lowest = await col
      .find({}, { projection: { _id: 0, name: 1 } })
      .sort({ score: 1 })
      .limit(1)
      .toArray();
    console.log('5)', lowest[0]?.name);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
