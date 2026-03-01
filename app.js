// app.js
const express = require("express");
const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public")); // serve CSS

// EJS setup
app.set("view engine", "ejs");
app.set("views", "./views");

// In‑memory "database"
const posts = [{ id: 1, title: "First Post", content: "Hello world!" }];

// Routes
app.get("/", (req, res) => {
  res.render("index", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new");
});

let nextId = 2; // starts after first dummy post

app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  const newPost = {
    id: nextId++,
    title,
    content,
  };

  posts.push(newPost);

  res.redirect("/");
});

app.get("/posts/:id/edit", (req, res) => {
  const id = req.params.id;
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("edit", { post });
});

app.post("/posts/:id/edit", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  post.title = title;
  post.content = content;

  res.redirect("/");
});

app.post("/posts/:id/delete", (req, res) => {
  const id = parseInt(req.params.id);
  const idx = posts.findIndex((p) => p.id === id);

  if (idx === -1) {
    return res.status(404).send("Post not found");
  }

  posts.splice(idx, 1);

  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Blog app running on http://localhost:3000");
});
