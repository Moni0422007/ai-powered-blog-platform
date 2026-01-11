import React, { useState } from "react";
import { Container, TextField, Button, Typography, Card, CardContent, Grid } from "@mui/material";
import { searchPosts } from "../api";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const data = await searchPosts(query);
    setResults(data);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center">
        Search Blog Posts
      </Typography>
      <TextField
        fullWidth
        label="Enter keywords..."
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleSearch}>
        Search
      </Button>

      <Grid container spacing={3} sx={{ mt: 3 }}>
        {results.map((post, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Card elevation={4}>
              <CardContent>
                <Typography variant="h6">{post.title}</Typography>
                <Typography variant="body2">{post.content}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
