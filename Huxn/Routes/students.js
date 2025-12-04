// organising our routes using router
// 1.  create a route folder and put all your routes in a separete folder
// 2.  create an instance of router.express()
// 3. instead of app.method we write router.method
// 4.  export router
// 5. import router in the main index.js file
// 6. use the (app.use) a buit-in middleware and provide routes

import express from "express";

const router = express.Router();

router.get("/all", (req, res) => {
  res.send("All students");
});
router.post("/create", (req, res) => {
  res.send("Add students");
});
router.put("/update", (req, res) => {
  res.send("Update students");
});
router.delete("/delete", (req, res) => {
  res.send("Delete students");
});

export default router;

// importing them inside the main index.js
import students from "./Huxn/Routes/students.js";
import teachers from "./Huxn/Routes/teachers.js";

app.use("/students", students);
app.use("/teachers", teachers);
// localhost:8000/students/all  -- all students (you must specify /students/ others in the students)
// use postman to test post, delete, put

// you must specify /teachers route before specifying the particular routes
