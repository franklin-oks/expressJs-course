// Serving static files using express js
// 1. create public folder with example.txt file with random text
// 2. create also an image folder with image all at the root directory

app.use(express.static("public"));
app.use(express.static("images"));
// when access localhos:8000/example.txt or /f-logo.jpg

// to access it with a route
app.use("/public", express.static("public"));
app.use("/images", express.static("images"));
