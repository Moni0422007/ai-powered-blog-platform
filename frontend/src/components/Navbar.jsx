import React from "react";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: "#fff",
    textDecoration: "none",
    marginRight: 16,
    borderBottom: isActive ? "2px solid #fff" : "none",
  });

  return (
    <AppBar position="static" sx={{ mb: 4 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          AI Blog Platform
        </Typography>

        <NavLink to="/" style={linkStyle}>
          <Button color="inherit">CreatePost</Button>
        </NavLink>

        <NavLink to="/posts" style={linkStyle}>
          <Button color="inherit">ViewPosts</Button>
        </NavLink>

        <NavLink to="/suggestions" style={linkStyle}>
          <Button color="inherit">AISuggestions</Button>
        </NavLink>

        <NavLink to="/search" style={linkStyle}>
          <Button color="inherit">SearchPosts</Button>
        </NavLink>
      </Toolbar>
    </AppBar>
  );
}
