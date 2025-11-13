// Vercel Serverless Function: Save contact messages to MongoDB
const { MongoClient } = require('mongodb');

let cachedClient = null;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || 'regalia';

  if (!uri) {
    res.status(500).json({ error: 'Missing MONGODB_URI environment variable' });
    return;
  }

  try {
    if (!cachedClient) {
      cachedClient = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
      await cachedClient.connect();
    }

    const db = cachedClient.db(dbName);
    const collection = db.collection('contacts');

    const { name, email, phone, subject, message } = req.body || {};

    if (!name || !email || !subject || !message) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const doc = {
      name,
      email,
      phone: phone || null,
      subject,
      message,
      createdAt: new Date()
    };

    await collection.insertOne(doc);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('MongoDB error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};