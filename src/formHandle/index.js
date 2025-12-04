// study more

// Express js handling form data
// to pass url encoded form data
app.use(express.urlencoded({ extended: true }));

app.post("/form", (req, res) => {
  console.log(req.body);
  res.send("form received");
});
// Express js handling form data
// to pass url encoded form data
app.use(express.urlencoded({ extended: true }));

app.post("/form", (req, res) => {
  console.log(req.body);
  res.send("form received");
});
