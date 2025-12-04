// basic routing
app.get("/", (req, res) => {
  res.send("<h1>WELCOME TO HOME</h1>");
});

//regEx
app.get(/x/, (req, res) => {
  res.send("If the path includes the letter X it will run");
});

// nested routes
app.get("/products/iphone", (req, res) => {
  res.send("provide products.iphone for it to run");
});

// multiple callback
app.get(
  "/single-cb",
  (req, res, next) => {
    console.log("Single Callback");
    next();
  },
  (req, res) => {
    res.send("Second callbacks");
  }
);

// Arrays of callbacks
console.clear();

const cb1 = (req, res, next) => {
  console.log("callback1");
  next();
};
const cb2 = (req, res, next) => {
  console.log("callback2");
  next();
};
const cb3 = (req, res) => {
  res.send("callback3");
};

app.get("/arrays", [cb1, cb2, cb3]);

// reapeating code
app.get("/students", (req, res) => {
  res.send("All students");
});
app.post("/students", (req, res) => {
  res.send("add new  students");
});
app.put("/students", (req, res) => {
  res.send("Update a students");
});
app.delete("/students", (req, res) => {
  res.send(" students deleted");
});

// refractor
app
  .route("/students")
  .get((req, res) => res.send("All stidents"))
  .post((req, res) => res.send("Add new student"))
  .put((req, res) => res.send("Update a student"))
  .delete((req, res) => res.send("Delete student"));

// Route params
app.get("/products/details/:id", (req, res) => {
  // const details = req.params.id;
  const { id } = req.params; //using destructuring
  res.send(` iphone ${id} received`);
});
app.get("/product/:category/:id", (req, res) => {
  const { category, id } = req.params;
  res.send(`category is ${category} with ID ${id}`);
});

// organising our routes using router
// 1.  create a route folder and put all your routes in a separete folder
// 2.  create an instance of router.express()
// 3. instead of app.method we write router.method
// 4.  export router
// 5. import router in the main index.js file
// 6. use the (app.use) a buit-in middleware and provide routes

// QUERY STRINGS IN EXPRESS JS
// Query Strings in express js - is a part of a route after the question mark
// ? it used to send data from client to the server. key = value
app.get("/products", (req, res) => {
  const { category } = req.query;
  res.send(`Response ok ${category}`);
  // /products?category==laptop   // gives iphone
});

// double query
app.get("/products", (req, res) => {
  const { category, id } = req.query;
  res.send(`Category: ${category} and ID: ${id}`);
  // /products?category==laptop&id=23
});
