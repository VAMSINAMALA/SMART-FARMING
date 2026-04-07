import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/CommunityForum.css";
const CommunityForum = () => {
  const [posts, setPosts] = useState([]);
  const [replies, setReplies] = useState({});
  const [newPost, setNewPost] = useState("");
  const [newReply, setNewReply] = useState({});

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get("http://127.0.0.1:5000/forum/list");
    setPosts(res.data.posts);

    const repliesMap = {};
    for (const post of res.data.posts) {
      const replyRes = await axios.get(
        `http://127.0.0.1:5000/forum/replies/${post.id}`
      );
      repliesMap[post.id] = replyRes.data.replies;
    }
    setReplies(repliesMap);
  };

  const handlePostSubmit = async () => {
    if (!newPost.trim()) return;
    await axios.post("http://127.0.0.1:5000/forum/post", {
      username: localStorage.getItem("username"),
      content: newPost,
    });
    setNewPost("");
    fetchPosts();
  };

  const handleReplyChange = (postId, value) => {
    setNewReply({ ...newReply, [postId]: value });
  };

  const handleReplySubmit = async (postId) => {
    if (!newReply[postId]?.trim()) return;
    await axios.post("http://127.0.0.1:5000/forum/reply", {
      post_id: postId,
      username: localStorage.getItem("username"),
      reply: newReply[postId],
    });
    setNewReply({ ...newReply, [postId]: "" });
    fetchPosts();
  };

  const handleDelete = async (postId) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/forum/delete/${postId}`, {
        data: { username: localStorage.getItem("username") },
      });
      fetchPosts();
    } catch (err) {
      console.error("Error deleting post", err);
    }
  };

  return (
    <div className="forum-container">
      <h2><span role="img" aria-label="sheaf of rice">🌾</span> Community Forum</h2>
      <div className="posts-section">
        {posts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="post">
              <strong>{post.username} says:</strong>
              <p>{post.content}</p>
              <span role="img" aria-label="clock">⏲</span> {new Date(post.timestamp).toLocaleString()}
              {post.username === localStorage.getItem("username") && (
                <button
                  className="delete-button"
                  onClick={() => handleDelete(post.id)}
                  title="Delete Post"
                >
                  <span role="img" aria-label="cross mark">🗑</span>
                </button>
              )}
              <div className="reply-box">
                <input
                  type="text"
                  placeholder="Reply to this post..."
                  value={newReply[post.id] || ""}
                  onChange={(e) => handleReplyChange(post.id, e.target.value)}
                />
                <button onClick={() => handleReplySubmit(post.id)}>
                <span role="img" aria-label="upload">⇡</span>
                </button>
              </div>
              {replies[post.id] && replies[post.id].length > 0 && (
                <div className="replies">
                  {replies[post.id].map((reply, idx) => (
                    <div key={idx} className="reply">
                      <strong>{reply.username}:</strong> {reply.reply}
                      <span className="timestamp">
                        <span role="img" aria-label="clock">⏲</span> {new Date(reply.timestamp).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
      <div className="new-post">
        <textarea
          placeholder="Share your thoughts or ask a question..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          aria-label="Share your thoughts"
        ></textarea>
        <button onClick={handlePostSubmit}>
        <span role="img" aria-label="Send post">𓂃🖊</span>
        </button>
      </div>
    </div>
  );
};

export default CommunityForum;
