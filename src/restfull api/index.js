// RESTfUL API - is a web servive that follows REST principles, using HTTP
// method to perform action on resources.
// api/products/allproducts etc

// REST API principles
// 1. stateless - every request from clients must contain all the
//                necessary information

// 2. Client server architecture - frontend and backend must communicate
//                                  via a well defined API

//status code
// 1. 200 OK - the request was successful, server has sent the requested
//             data (GET request)
// 2. 201  - resorces was successfully created (POST request)
// 3. 204 NO CONTENT - the request was successful but no data to return
//                     (PUT and DELETE request)
//
// 4XX (client error code. issues with client request)
// 1. 400 Bad request - the server could not process the request due to
//                       bad syntax
// 2. 401 Unauthorised - the request lacks valid authentication credentials
// 3. 403 Forbidden - the server understands the request but will not process it
// 4. 404 Not Found - the request was not found on the server

// 5XX (server errors)
// 1. 500 internal server error - when the server encounters unexpected error
// 2. 502 bad gateway - the server receives an invalid response fron upstream server
// 3. 503 Service unavailable - server is unavailable (maintenance or overloaded)

// to get all products
app.get("/api/products", (req, res) => {
  const products = [
    { id: 1, name: "laptop", price: 2000 },
    { id: 2, name: "Phone", price: 4000 },
  ];
  res.status(200).json({ products });
});

// get a single products
app.get("/api/products/:id", (req, res) => {
  const products = [
    { id: 1, name: "laptop", price: 2000 },
    { id: 2, name: "Phone", price: 4000 },
  ];
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.status(200).json(product);
});

// create a new product
app.post("/api/products", (req, res) => {
  const newProduct = req.body;
  newProduct.id = Date.now();
  res.status(201).json(newProduct);
});
