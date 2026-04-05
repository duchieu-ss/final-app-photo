import React from "react";
import { useLocation } from "react-router-dom";
import models from "../../modelData/models";
import { AppBar, Toolbar, Typography } from "@mui/material";

function TopBar() {
  const location = useLocation();
  const path = location.pathname;

  let text = "Photo Sharing App";

  if (path.startsWith("/users/")) {
    const id = path.split("/")[2];
    const user = models.userModel(id);
    if (user) text = `${user.first_name} ${user.last_name}`;
  }

  if (path.startsWith("/photos/")) {
    const id = path.split("/")[2];
    const user = models.userModel(id);
    if (user) text = `Ảnh của ${user.first_name} ${user.last_name}`;
  }

  return (
    <AppBar
      position="static"
      sx={{ background: "linear-gradient(45deg, #2196F3, #21CBF3)" }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Nam 📸
        </Typography>

        <Typography variant="h6">{text}</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;