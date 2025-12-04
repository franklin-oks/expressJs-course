// Middleware in nextjs
// middleware are functions that executes before the final request handler
// workflow: client request - middleware function - route handler - response to client
// middleware are essentials for loggin, authentication, request parsing, error handling etc.

// Types of middleware
// 1. Application level middleware - applies to all route in an app - app.use(loggermiddleware)
// 2. router level middleware - apply to specific route group - router.use(authMiddleware)
// 3. built in middleware - comes with esxpress js - app.use(express.json())
// 4. third party middleware - additional libraly - e.g app.use(cors())
// 5. error handling middleware - handles error inrequest - app.use(errorMiddleware)

// middleware (in a single route) once u access /welcome route
app.use("/welcome", (req, res, next) => {
  console.log("A new request recieved at" + Date.now());
  next();
});

app.get("/welcome", (req, res) => {
  res.send("<h1>WELCOME WITH MIDDLEWARE");
});

// middleware with event
app.use((req, res, next) => {
  console.log("middle");
  res.on("finish", () => {
    console.log("End");
  });
  next();
});
app.get("/", (req, res) => {
  console.log("start");

  res.send("<h1>WELCOME TO EXPRESS JS COURSE</h1>");
});
// OUTPUT: middle - from middleware
//          start - from route home
//          end  - after event finish

// Error middleware
app.get("/error", () => {
  throw new Error("this is a text error");
  //instead of jebrish error message we display the middlware error below
});

// error middleware
app.use((err, req, res, next) => {
  console.error(err.message);
  res.send("Internal Server Error!");
});
