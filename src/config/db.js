import mongoose from "mongoose";

// / Expressjs Database (MongoDB and Mongoose)
// two methods to integrate mongoDB
// 1. install it in our machine or access it in the cloud

// to perform crud operations we create a models folder with
// person.js file

export const connectDB = async () => {
  const MONGODB_URL =
    "mongodb+srv://frotech:frotech123@cluster0.qqq9sf3.mongodb.net/?appName=Cluster0/express";
  await mongoose.connect(MONGODB_URL).then(() => {
    console.log("Database connected");
  });
};

// USED INSIDE THE MAIN INDEX.JS
import { connectDB } from "./config/db.js"; //imported to index.js
import { Person } from "./models/person.js";

await connectDB();
app.use(express.json()); //apply in all our routes

// lets create a route to add a person to our database
app.post("/person", async (req, res) => {
  const { name, email, age } = req.body;
  const newPesron = new Person({
    name,
    age,
    email,
  });

  await newPesron.save();
  console.log(newPesron);

  res.send("Person successfuly added!");
});
//A route to update a newPerson in our mongoDB
app.put("/person", async (req, res) => {
  const { email } = req.body;

  const personData = await Person.find({ email });
  // const personData = await Person.findOne({ email }); finds using only one value
  // const personData = await Person.findById(id); finds using the mongoDB Id of the user
  // const personData = await Person.findByIdAndUpdate(id,{age:28}); this methods dosent need newPerson.save() again
  console.log(personData);
  personData.email = "update@email.com";
  await personData.save();

  res.send("Person successfuly added!");
});

// Deleting data from mongoDB
app.delete("/person/:id", (req, res) => {
  const { id } = req.params;
  Person.findByIdAndDelete(id);
  res.send("User Deleted");
});
