// scripts/seed.js — Run seed data via Node.js (no mysql CLI needed)
// Usage: npm run seed

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mysql = require('mysql2/promise');
const fs    = require('fs');
const path  = require('path');

async function runSeed() {
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME     || 'hospital',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,  // needed to run multiple SQL statements at once
  });

  console.log('✅  Connected to MySQL database:', process.env.DB_NAME);

  const seedSQL = fs.readFileSync(path.join(__dirname, '../seed.sql'), 'utf8');

  try {
    console.log('⏳  Running seed.sql …');
    const results = await conn.query(seedSQL);

    // The last statement is SELECT (verify counts) — log it
    const countResult = results[0];
    if (Array.isArray(countResult)) {
      const lastArray = countResult[countResult.length - 1];
      if (Array.isArray(lastArray)) {
        console.log('\n📊  Seeded data summary:');
        lastArray.forEach(row => {
          console.log(`   ${row.entity.padEnd(14)} → ${row.total} records`);
        });
      }
    }

    console.log('\n🎉  Seed completed successfully!\n');
  } catch (err) {
    console.error('❌  Seed failed:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

runSeed();
