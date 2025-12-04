import express from "express";
const app = express();
const host = 8000;
// app.use("/students", student);

app.listen(8000, () =>
  console.log(`server running on http://localhost:${host}`)
);
