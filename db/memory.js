let posts = [];
let nextId = 1;

async function getAllPosts() {
  return [...posts].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

async function createPost(content) {
  const post = {
    id: nextId++,
    content,
    created_at: new Date().toISOString(),
  };
  posts.push(post);
  return post;
}

module.exports = { getAllPosts, createPost };
