import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

import ViewPosts from "./pages/ViewPosts";
import CreatePost from "./pages/CreatePost";
import SearchPosts from "./pages/SearchPosts";
import AISuggestions from "./pages/AISuggestions";

export default function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            AI Blog Platform
          </Typography>

          <Button color="inherit" component={Link} to="/">Posts</Button>
          <Button color="inherit" component={Link} to="/create">Create</Button>
          <Button color="inherit" component={Link} to="/search">Search</Button>
          <Button color="inherit" component={Link} to="/ai">AI</Button>
        </Toolbar>
      </AppBar>

      {/* FULL SCREEN AREA */}
      <Box
        sx={{
          minHeight: "calc(100vh - 64px)",
          width: "100%",
          backgroundColor: "#e0dfe3ff",
          padding: 4,

          display: "flex",              // ✅ MISSING LINE (CRITICAL)
          justifyContent: "center",     // center horizontally
          alignItems: "flex-start",     // start from top
        }}
      >
        {/* CONTENT WIDTH CONTROL */}
        <Box sx={{ width: "100%", maxWidth: 1200 }}>
          <Routes>
            <Route path="/" element={<ViewPosts />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/search" element={<SearchPosts />} />
            <Route path="/ai" element={<AISuggestions />} />
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}
