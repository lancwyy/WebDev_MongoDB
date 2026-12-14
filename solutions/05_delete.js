// Solutions: Exercise 5 practice (Delete)
// Run: npm run ex2 first (reset data), then: node solutions/05_delete.js
import { client, dbName } from '../src/db.js';

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');

    // 1. Delete all ME students
    const r1 = await col.deleteMany({ dept: 'ME' });
    console.log('1) deleted:', r1.deletedCount);

    // 2. Delete the highest-scoring student: find it, then delete by _id
    const top = await col.findOne({}, { sort: { score: -1 } });
    if (top) {
      const r2 = await col.deleteOne({ _id: top._id });
      console.log(`2) deleted ${top.name} (${top.score}):`, r2.deletedCount);
    }
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
