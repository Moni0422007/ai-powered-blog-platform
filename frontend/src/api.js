 const API = "http://127.0.0.1:5000";

// Create a blog post
export async function createPost(post) {
  return fetch(`${API}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  }).then((res) => res.json());
}

// Get all posts
export async function getPosts() {
  const res = await fetch(`${API}/posts`);
  const data = await res.json();

  // If backend returns a raw list: [ {...}, {...} ]
  if (Array.isArray(data)) return data;

  // If backend returns { posts: [...] }
  return data.posts;
}

// Get AI suggestions
export async function getSuggestions(topic) {
  const res = await fetch("http://127.0.0.1:5000/suggest", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic }),
  });

  return res.json();
}


// Search posts
export async function searchPosts(query) {
  return fetch(`${API}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  }).then((res) => res.json());
}

export async function addComment(post_id, text) {
  const res = await fetch("http://127.0.0.1:5000/comment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post_id, text }),
  });
  return res.json();
}
