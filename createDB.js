const { MongoClient } = require('mongodb');
var data = require("./data.js").data;

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'planet';

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  
  const db = client.db(dbName);
  const collection = db.collection('planets');

  // Очищаем коллекцию перед вставкой, чтобы избежать дубликатов при повторном запуске
  await collection.deleteMany({}); 

  // Вставляем данные из data.js
  const insertResult = await collection.insertMany(data);
  console.log('Inserted documents =>', insertResult);

  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());