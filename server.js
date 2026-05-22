const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.get("/", async (_req, res) => {
  const posts = await db.getAllPosts();
  res.render("index", { posts, error: null });
});

app.post("/posts", async (req, res) => {
  const content = req.body.content?.trim();
  if (!content) {
    const posts = await db.getAllPosts();
    return res.status(400).render("index", {
      posts,
      error: "Post content cannot be empty.",
    });
  }

  await db.createPost(content);
  res.redirect("/");
});

(async () => {
  if (db.migrate) {
    await db.migrate();
  }
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
})();
