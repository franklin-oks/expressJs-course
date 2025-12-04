// Templating Engine in express js
// A templating engine generates dynamic HTML by embedding javascript like
// logic within the html files

// Templating engine are used to render views dynamically by integrating
// them into the application

//1. npm install ejs
// 2. create a folder at the root directory called views with index.ejs file
// 3. set ejs as the view engine
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  const userName = "Franklin Okeke Obinna CEO frotechintl";
  res.render("index", { userName });
});
