// Import required packages
const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB Atlas using URI from .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define a Person schema
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // name is required
  age: Number,
  favoriteFoods: [String], // array of strings
});

// Create the Person model
const Person = mongoose.model("Person", personSchema);

// ---------------------------
// 1) Create and Save a Record
// ---------------------------
const person = new Person({
  name: "Alice",
  age: 25,
  favoriteFoods: ["Pizza", "Pasta"],
});

person.save((err, data) => {
  if (err) return console.error(err);
  console.log("Saved person:", data);
});

// ---------------------------
// 2) Create Many Records
// ---------------------------
const arrayOfPeople = [
  { name: "John", age: 30, favoriteFoods: ["Burger", "Fries"] },
  { name: "Mary", age: 22, favoriteFoods: ["Salad"] },
  { name: "David", age: 28, favoriteFoods: ["Steak", "Fish"] },
];

Person.create(arrayOfPeople, (err, people) => {
  if (err) return console.error(err);
  console.log("People created:", people);
});

// ---------------------------
// 3) Use Model.find()
// ---------------------------
Person.find({ name: "John" }, (err, people) => {
  if (err) return console.error(err);
  console.log("Found people named John:", people);
});

// ---------------------------
// 4) Use Model.findOne()
// ---------------------------
Person.findOne({ favoriteFoods: "Pizza" }, (err, person) => {
  if (err) return console.error(err);
  console.log("Person who likes Pizza:", person);
});

// ---------------------------
// 5) Use Model.findById()
// ---------------------------
const personId = "replace_with_valid_id_here";
Person.findById(personId, (err, person) => {
  if (err) return console.error(err);
  console.log("Person by ID:", person);
});

// ---------------------------
// 6) Classic Update (find -> edit -> save)
// ---------------------------
Person.findById(personId, (err, person) => {
  if (err) return console.error(err);
  person.favoriteFoods.push("hamburger");
  person.save((err, updatedPerson) => {
    if (err) return console.error(err);
    console.log("Updated person with hamburger:", updatedPerson);
  });
});

// ---------------------------
// 7) findOneAndUpdate()
// ---------------------------
const personName = "John";
Person.findOneAndUpdate(
  { name: personName },
  { age: 20 },
  { new: true },
  (err, updatedDoc) => {
    if (err) return console.error(err);
    console.log("Updated John's age:", updatedDoc);
  }
);

// ---------------------------
// 8) Delete One by ID
// ---------------------------
Person.findByIdAndRemove(personId, (err, removedDoc) => {
  if (err) return console.error(err);
  console.log("Removed person:", removedDoc);
});

// ---------------------------
// 9) Delete Many (all Marys)
// ---------------------------
Person.remove({ name: "Mary" }, (err, result) => {
  if (err) return console.error(err);
  console.log("Deleted Marys:", result);
});
