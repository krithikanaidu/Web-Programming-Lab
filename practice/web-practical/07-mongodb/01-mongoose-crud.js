// EXPERIMENT 11: basic CRUD with MongoDB using Mongoose.
// BEFORE RUNNING: start MongoDB (run `mongod` in another terminal, or start the MongoDB service).
// RUN: node 01-mongoose-crud.js        (needs ../node_modules, already in the project root)
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  email: String,
});
const User = mongoose.model('User', userSchema);        // collection name becomes "users"

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/labdb');   // use 127.0.0.1, not localhost
  console.log('Connected to MongoDB');

  await User.deleteMany({});                                    // clean start

  // CREATE
  await User.create({ name: 'Asha', age: 20, email: 'asha@example.com' });
  await User.insertMany([{ name: 'Ravi', age: 21 }, { name: 'Meera', age: 19 }]);

  // READ
  console.log('All:', await User.find());
  console.log('Age > 19:', await User.find({ age: { $gt: 19 } }));
  console.log('One:', await User.findOne({ name: 'Asha' }));

  // UPDATE
  await User.updateOne({ name: 'Asha' }, { $set: { age: 22 } });
  console.log('After update:', await User.findOne({ name: 'Asha' }));

  // DELETE
  await User.deleteOne({ name: 'Ravi' });
  console.log('After delete:', await User.find());

  await mongoose.connection.close();
}

main().catch(err => { console.log('Error:', err.message); process.exit(1); });
