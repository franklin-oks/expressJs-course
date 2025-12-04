// HTTP METHODS
// expressJs supports differnt types of http request to handle clients
// request
// Exampls
// 1. GET = used to fetch data from the server(parameters can be passed
// using route parameters or query string)
// 2. POST = Used to send data to server and create a new resources (
// requires middleware(express.Json()) to handle JSON input)
// 3. PUT
// 4. DELETE

app.use(express.json()); //middleweare for requests
// POST(posting data to server)
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  res.json({
    message: `user ${name} with email ${email} created successfully`,
  });
});

// PUT(updating existing data in the server)
app.put("/users/:id", (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;
  res.json({
    message: `user ${userId} updated to ${name} ${email}`,
  });
});

// delete
app.delete("/users/:id", (req, res) => {
  const userId = req.params.id;
  res.json({
    message: `user with id ${id} deleted successfully!`,
  });
});

// how to chain different parameters
// /users/:name/:id
app.get("/users/:name/:id", (req, res) => {
  const { name, id } = req.params;
  res.json({
    id,
    name,
  });
  //   to make the id to be 5numbers only we use regEx
  // app.get('/users/:name/:id([0-9]{5}))  id must be 5 numbers only no char
});

// catch all invalid routes (404)
app.get("*", (req, res) => {
  res.send("Sorry invalid URL ");
});
