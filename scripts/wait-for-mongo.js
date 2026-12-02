import mongoose from 'mongoose';

console.log('Waiting for local MongoDB...');
try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 60_000,
  });
  await mongoose.connection.db.admin().ping();
  console.log('MongoDB is ready. Starting the backend.');
} catch (error) {
  console.error('MongoDB failed to become ready:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
