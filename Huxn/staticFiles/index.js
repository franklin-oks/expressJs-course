// serving static files in express js
// create a public folder at the root directory where our frontend
// files htm, css, images etc will be
import path from "path";

// Built-in middleware that enable us serve our static files
app.use(express.static("/public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "./public/index.html"));
  // join current working direcorty(cwd) with public/index.html
});
