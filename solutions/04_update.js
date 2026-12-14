// Solutions: Exercise 4 practice (Update)
// Run: npm run ex2 first (reset data), then: node solutions/04_update.js
import { client, dbName } from '../src/db.js';

async function main() {
  try {
    await client.connect();
    const col = client.db(dbName).collection('students');

    // 1. Ben's score keeps changing because $inc adds 5 on EVERY run
    //    ($set is idempotent: running it again gives the same value; $inc is not)

    // 2. Move David to EE
    const r2 = await col.updateOne({ name: 'David' }, { $set: { dept: 'EE' } });
    console.log('2) modified:', r2.modifiedCount);

    // 3. passed: true for score >= 60
    const r3 = await col.updateMany({ score: { $gte: 60 } }, { $set: { passed: true } });
    console.log('3) modified:', r3.modifiedCount);

    // 4. No match -> matchedCount 0, modifiedCount 0 (no error is thrown!)
    const r4 = await col.updateOne({ name: 'Nobody' }, { $set: { score: 100 } });
    console.log('4) matched:', r4.matchedCount, 'modified:', r4.modifiedCount);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
