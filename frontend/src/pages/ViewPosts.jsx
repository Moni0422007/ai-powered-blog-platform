import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Chip,
} from "@mui/material";
import { getPosts, addComment } from "../api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ViewPosts() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [sentiments, setSentiments] = useState({});

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  const handleComment = async (postId) => {
    if (!commentText[postId]) return;

    const res = await addComment(postId, commentText[postId]);

    setSentiments((prev) => ({
      ...prev,
      [postId]: res.sentiment,
    }));

    setCommentText((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  return (
    <Box sx={{ maxWidth: "900px", margin: "0 auto" }}>
      <Typography variant="h4" sx={{ mb: 4, textAlign: "center" }}>
        Latest Blogs
      </Typography>

      {posts.map((post) => (
        <Card key={post.id} sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h5">{post.title}</Typography>

            {/* MARKDOWN CONTENT */}
            <Box sx={{ mt: 2, color: "#e0e0e0" }}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.content}
              </ReactMarkdown>
            </Box>

            {/* COMMENT INPUT */}
            <TextField
              label="Add a comment"
              fullWidth
              multiline
              rows={2}
              sx={{ mt: 3 }}
              value={commentText[post.id] || ""}
              onChange={(e) =>
                setCommentText({
                  ...commentText,
                  [post.id]: e.target.value,
                })
              }
            />

            <Button
              variant="contained"
              sx={{ mt: 1 }}
              onClick={() => handleComment(post.id)}
            >
              Submit Comment
            </Button>

            {/* SENTIMENT OUTPUT */}
            {sentiments[post.id] && (
              <Chip
                label={`Sentiment: ${sentiments[post.id]}`}
                sx={{
                  mt: 2,
                  backgroundColor:
                    sentiments[post.id] === "Positive"
                      ? "#4caf50"
                      : sentiments[post.id] === "Negative"
                      ? "#f44336"
                      : "#9e9e9e",
                  color: "white",
                }}
              />
            )}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}