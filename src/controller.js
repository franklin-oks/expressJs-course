// To serve all our routing code and use it in index.js
export const usernameController = (req, res) => {
  const username = req.params.username;
  res.send(`<h1>Welcome ${username}</h1>`);
};

export const searchController = (req, res) => {
  const keyword = req.query.keyword;
  res.send(`Searching for ${keyword}`);
};

export const userLogin = (req, res) => {
  res.send("<h1>This is user login </h1>");
};
export const userSignUp = (req, res) => {
  res.send("<h1>This is user sign up </h1>");
};

// using routing inside index.html
//1. Basic Routing
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Home Page</h1>");
});

app.get("/about", (req, res) => {
  res.send("<h1>WELCOME TO ABOUT PAGE</h1>");
});
// Nested routing

app.get("/services/elctrical", (req, res) => {
  res.send("Visit services/electrical for it to work");
});

// HUXN_WEBDEV

// Arrays of caallbacks
const cb1 = (req, res, next) => {
  console.log("first callback");
  next();
};
const cb2 = (req, res, next) => {
  console.log("second callback");
  next();
};
const cb3 = (req, res) => {
  console.log("third callback");
  res.send("Arrays of callbacks");
};

app.get("/array-cb", [cb1, cb2, cb3]);
