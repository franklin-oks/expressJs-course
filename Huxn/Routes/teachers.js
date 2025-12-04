import express from "express";

const router = express.Router();

router.get("/all", (req, res) => {
  res.send("All teacher");
});
router.post("/create", (req, res) => {
  res.send("Add teacher");
});
router.put("/update", (req, res) => {
  res.send("Update teacher");
});
router.delete("/delete", (req, res) => {
  res.send("Delete teacher");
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
