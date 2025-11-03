// --- Discussion Forum Logic ---
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("discussionForm");
  const feed = document.getElementById("discussionFeed");
  const authorInput = document.getElementById("author");
  const contentInput = document.getElementById("postContent");

  // Load existing posts
  let posts = JSON.parse(localStorage.getItem("discussionPosts")) || [];

  // Render posts
  function renderPosts() {
    feed.innerHTML = "";
    if (posts.length === 0) {
      feed.innerHTML = "<p style='text-align:center; color:#777;'>No discussions yet. Be the first to post!</p>";
      return;
    }

    posts.slice().reverse().forEach((post) => {
      const div = document.createElement("div");
      div.classList.add("post");
      div.innerHTML = `
        <h4>${post.author}</h4>
        <p>${post.content}</p>
        <small>🕒 ${new Date(post.date).toLocaleString()}</small>
      `;
      feed.appendChild(div);
    });
  }

  // Handle new post
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = authorInput.value.trim() || "Anonymous";
    const content = contentInput.value.trim();

    if (!content) return alert("Please write something before posting!");

    const newPost = {
      author,
      content,
      date: new Date().toISOString(),
    };

    posts.push(newPost);
    localStorage.setItem("discussionPosts", JSON.stringify(posts));

    contentInput.value = "";
    renderPosts();
  });

  renderPosts();
});
