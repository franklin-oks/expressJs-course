// Cookies    = Cookies are small data files send from the server to the
//              Client. stored in clients browser. They are sent back with
//              Every request to the server.

// Uses of cookies
// 1. Session Management - Maintaining user login session
// 2. Personalization - Enhancing user experience with reccommendations
// 3. User Tracking  -  Monitoring user behaviour on the website

// usesage visit npm.js
// 1. npm install cookie-parser
// 2. import cookieParser from 'cookie-parser'

app.use(cookieParser()); //cookieParser middleware

app.get("/", (req, res) => {
  res.cookie("name", "expressjs", { maxAge: 360000 }); //cookie with expiry time
  res.send("<h1>welcome to home page</h1>");
});

app.get("/fetch", (req, res) => {
  console.log(req.cookies);
  res.send("API called");
});

// session
import session from "express-session";
// session is a stateless- meaning each request is independent and does not
// retain user data
// cookie - stores data on the client which can be exposed but session
// stores data on the server and generate a unique session id to the client
// as a cookie

// visit npmjs.com search express session
// npm i express-session
// import session from 'express-session'

app.use(
  session({
    secret: "sample-secret", //generate secrest id
    resave: false, //aviods saving all time
    saveUninitialized: false, //aviods saving empty session
  })
);

app.get("/visit", (req, res) => {
  if (req.session.page_views) {
    req.session.page_views++;
    res.send(`You visited this page ${req.session.page_views} times`);
  } else {
    req.session.page_views = 1;
    res.send("Welcome to this page for the first time!");
  }
});

// to remove seesion from the backend
app.get("/remove-visit", (req, res) => {
  req.session.destroy();
  res.send("Session removed");
});
