import express from "express";
import {
  allStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/student.js";
const router = express.Router();

router.get("/all", allStudents);
router.post("/create", addStudent);
router.put("/update", updateStudent);
router.delete("/delete", deleteStudent);

export default router;

// NB: controller was imported here and this file will (leanControler.js)
// will now be imported in the main index.js to be used

// inside the main index.js
// import student from "./Huxn/Routes/learnControler.js";
// app.use("/students", student);

// so you must provide students/ before other routes
