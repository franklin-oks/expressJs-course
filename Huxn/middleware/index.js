import express from "express";
const app = express();
// Getting a data from the backend to the frontend
// create a products folder/file to be exported
app.get("/products", (req, res) => {
  res.status(201).json(products);
});

// Middleware in expressjs
// is a javascript function that is in between request and response
// which takes three parameters req, res, next

// lets assume we are getting a user data from the backend
// Middleware
const userDetails = (req, res, next) => {
  console.log("Username : (Alex)");
  console.log("email : (Alex@gmail.com)");
  console.log("password : (Alex5566)");
  console.log("age : (26)");
  next();
};

export default userDetails; //to be used in index.js

// import in index.js
// app.get("/", userDetails, (req, res) => {
//   res.send("<h2>HELLO ADMIN </h2>");
// });

// insetead of puuting the userDetails inside the function
// we can use app.use(userDetails). and it will run for every
// request made by the user

app.use(userDetails);

app.get("/", (req, res) => {
  res.send("<h2>HELLO ADMIN </h2>");
});
app.get("/about", (req, res) => {
  res.send("<h2>HELLO ABOUT </h2>");
});
app.get("/contact", (req, res) => {
  res.send("<h2>HELLO CONTACT </h2>");
});
// the middleware will run for all the request above
