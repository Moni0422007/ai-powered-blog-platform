import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
} from "@mui/material";
import { getSuggestions } from "../api";

export default function AISuggestions() {
  const [topic, setTopic] = useState("");
  const [ideas, setIdeas] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSuggest = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setError("");
    setIdeas("");

    try {
      const res = await getSuggestions(topic);
      setIdeas(res.suggestions);
    } catch {
      setError("Failed to fetch AI suggestions");
    }

    setLoading(false);
  };

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <Box sx={{ maxWidth: 900, width: "100%" }}>
        <Typography variant="h4" color="black" gutterBottom>
          AI Blog Idea Generator
        </Typography>

        <Paper sx={{ p: 3 }}>
          <TextField
            label="Enter topic"
            fullWidth
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={handleSuggest}
            disabled={loading}
          >
            {loading ? "Generating..." : "Get Suggestions"}
          </Button>

          {ideas && (
            <Paper
              sx={{
                mt: 3,
                p: 2,
                backgroundColor: "#f2eeeeff",
                whiteSpace: "pre-line",
              }}
            >
              {ideas}
            </Paper>
          )}

          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
        </Paper>
      </Box>
    </Box>
  );
}
