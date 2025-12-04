// Authentication  - is the process of verifying the identity of a user
//                   in expressjs authentication ensures only authorize
//                   users access certain resources

// two main ways to implement authentication in expressjs
// 1. using session-based authentication
// 2. Token-based authentication (using JWT and OAuth tokens)
import cookieParser from "cookie-parser";
import session from "express-session";
app.use(express.json()); //middlware to use json()
app.use(cookieParser());
app.use(
  session({
    secret: "sample-secret", //generate secrest id
    resave: false, //aviods saving all time
    saveUninitialized: false, //aviods saving empty session
  })
);

const users = []; //database
// to create multiple routes
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  users.push({
    username,
    password,
  });
  res.send("User registered");
});
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user || password !== user.password) {
    return res.send("Invalid Credentials");
  }
  req.session.user = user;
  res.send("User Loged In");
});

app.get("/dashboard", (req, res) => {
  if (!request.session.user) {
    return res.send("User Unauthorized");
  }
  res.send(`Welcome ${request.session.user.username}`);
});

// JWT
// JWT -(JSON WEB TOKEN) is a stateless authentication method that sends
// a token instead of saving session to the server
//  npm i jsonwebtoken
//npm i bcryptjs  // to script the user password
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
app.use(express.json());
const users2 = [];

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hasedPassword = await bcrypt.hash(password, 10);
  users2.push({
    username,
    password: hasedPassword,
  });
  res.send("User registered");
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users2.find((u) => u.username === username);
  // compare the initial password and the hased password
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.send("Invalid Credentials");
  }
  const token = jwt.sign({ password }, "text#secret");
  res.json(token);
});

app.get("/dashboard", (req, res) => {
  try {
    const token = request.header("Authorization");
    const decodedToken = jwt.verify(token, "text#secret");
    if (decodedToken.username) {
      res.send(`Welcome ${decodedToken.username}`);
    } else {
      res.send("Invalid Credentials");
    }
  } catch (error) {
    res.send("Invalid Credentials");
  }
});
