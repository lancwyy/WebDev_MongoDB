// Exercise 1: Connect to Atlas
// Run: npm run ex1
import { client, dbName } from './db.js';

async function main() {
  try {
    await client.connect();

    // "ping" is the simplest command: it succeeds only if the server answers
    await client.db('admin').command({ ping: 1 });
    console.log('Connected to MongoDB!');

    // List the collections in our database (empty until we insert data)
    const collections = await client.db(dbName).listCollections().toArray();
    console.log(`Collections in "${dbName}":`, collections.map((c) => c.name));
  } catch (err) {
    console.error('Connection failed:', err.message);
    console.error('Check: 1) .env  2) database user/password  3) Atlas Network Access (your IP)');
  } finally {
    await client.close();
  }
}

main();

// ── Practice ───────────────────────────────────────────────
// 1. Put a wrong password in .env and run again. What error do you get?
// 2. Remove your IP from Atlas Network Access and run again. What happens?
//    (Put both back afterwards!)
