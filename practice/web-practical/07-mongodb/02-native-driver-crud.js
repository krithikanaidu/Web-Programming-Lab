// Same CRUD using the native MongoDB driver (if the question says "native driver").
// Needs the package:  npm install mongodb   (not included in node_modules here; practise the install at home)
// RUN: node 02-native-driver-crud.js        (start `mongod` first)
const { MongoClient } = require('mongodb');

async function main() {
  const client = new MongoClient('mongodb://127.0.0.1:27017');
  await client.connect();
  const users = client.db('labdb').collection('users');

  await users.deleteMany({});
  await users.insertOne({ name: 'Asha', age: 20 });                 // CREATE
  await users.insertMany([{ name: 'Ravi', age: 21 }, { name: 'Meera', age: 19 }]);

  console.log(await users.find().toArray());                        // READ
  console.log(await users.findOne({ name: 'Asha' }));

  await users.updateOne({ name: 'Asha' }, { $set: { age: 22 } });   // UPDATE
  await users.deleteOne({ name: 'Ravi' });                          // DELETE

  console.log(await users.find().toArray());
  await client.close();
}
main().catch(console.error);
