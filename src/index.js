//1. create a folder
// 2. npm init -y
// 3. npm i express and nodemon
// 4. create instance of express
// 5. provide a port: 8000
//  6. update package.json script :"nodemon index.js"
import express from "express";
// import router from "./route.js";

const app = express();
// app.use("/user", router); //using routes in our index.js

app.get("/", (req, res) => {
  res.send("<h1>welcome to home page</h1>");
});

app.listen(8000, () => console.log("server up on port 8000!"));
