import mongoose from 'mongoose';
import { randomBytes, scryptSync } from 'node:crypto';
import { studioAccounts, studioPortfolios } from '../fixtures/studio-portfolios.js';

try { process.loadEnvFile(); } catch (error) { if (error.code !== 'ENOENT') throw error; }
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/payment_center';
console.log('Resetting the Jordan and empty Studio demo portfolios to studio-v1.');
try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  const db = mongoose.connection.db;
  for (const portfolio of studioPortfolios()) {
    await db.collection('paymentCenterDemoV3').replaceOne({ _id: portfolio._id }, portfolio, { upsert: true });
  }
  for (const account of studioAccounts) {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(process.env[account.passwordEnv] || account.defaultPassword, salt, 64).toString('hex');
    await db.collection('paymentCenterUsers').updateOne({ _id: account.email }, {
      $set: { name: account.name, portfolioId: account.portfolioId, salt, hash },
    }, { upsert: true });
    console.log('Ready:', account.email);
  }
  console.log('Seed complete. Reload Payment Center to see the baseline.');
} finally {
  await mongoose.disconnect();
}
