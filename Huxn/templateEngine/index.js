// Template engines in expressjs
// ejs(embedded javascript template engine)

// Templating Engine in express js
// A templating engine generates dynamic HTML by embedding javascript like
// logic within the html files

// Templating engine are used to render views dynamically by integrating
// them into the application

//1. npm install ejs
// 2. create a folder at the root directory called views with index.ejs file
// 3. set ejs as the view engine

// download ejs extension in vs code to neat color

app.set("view engine", "ejs"); //tells express to use template engine

app.get("/", (req, res) => {
  const data = {
    name: "Frotech Intl", //to display variable in ejs
    userId: 2,
  };
  res.render("index", data);
});
app.get("/about", (req, res) => {
  res.render("about");
});
