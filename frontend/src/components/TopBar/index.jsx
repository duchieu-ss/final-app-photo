import React from "react";

import axios from "axios";

import { useLocation } from "react-router-dom";

import models from "../../modelData/models";

import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  Button,
} from "@mui/material";

import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";

function TopBar({
  user,
  onPhotoUpload,
}) {
  const location =
    useLocation();

  const path =
    location.pathname;

  let text =
    "Photo Sharing App";

  // USER DETAIL
  if (
    path.startsWith("/users/")
  ) {
    const id =
      path.split("/")[2];

    const userData =
      models.userModel(id);

    if (userData) {
      text = `${userData.first_name} ${userData.last_name}`;
    }
  }

  // USER PHOTOS
  if (
    path.startsWith("/photos/")
  ) {
    const id =
      path.split("/")[2];

    const userData =
      models.userModel(id);

    if (userData) {
      text = `Ảnh của ${userData.first_name} ${userData.last_name}`;
    }
  }

  // ================= UPLOAD =================
  const handleUpload =
    async (e) => {
      try {
        const file =
          e.target.files[0];

        if (!file) return;

        const formData =
          new FormData();

        formData.append(
          "photo",
          file
        );

        const res =
          await axios.post(
            "http://localhost:5000/photos/new",
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },

              withCredentials: true,
            }
          );

        console.log(
          "UPLOAD SUCCESS:",
          res.data
        );

        alert(
          "✅ Upload thành công"
        );

        // REFRESH
        if (onPhotoUpload) {
          onPhotoUpload();
        }
      } catch (err) {
        console.log(
          "UPLOAD ERROR:",
          err
        );

        alert(
          "❌ Upload thất bại"
        );
      }
    };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background:
          "rgba(15,23,42,0.7)",

        backdropFilter:
          "blur(12px)",

        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",

          justifyContent:
            "space-between",
        }}
      >
        {/* LEFT */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",

            color: "white",
          }}
        >
          {text}
        </Typography>

        {/* RIGHT */}
        <Box
          sx={{
            display: "flex",

            alignItems: "center",

            gap: 2,
          }}
        >
          {/* ADD PHOTO */}
          <Button
            variant="contained"
            component="label"
            startIcon={
              <AddPhotoAlternateIcon />
            }
            sx={{
              borderRadius:
                "12px",

              textTransform:
                "none",

              fontWeight:
                "bold",
            }}
          >
            Add Photo

            <input
              hidden
              type="file"
              accept="image/*"
              onChange={
                handleUpload
              }
            />
          </Button>

          {/* USER NAME */}
          <Typography
            sx={{
              color: "white",

              fontWeight: "600",
            }}
          >
            {user?.first_name}{" "}
            {user?.last_name}
          </Typography>

          {/* AVATAR */}
          <Avatar
            sx={{
              background:
                "linear-gradient(135deg,#2563eb,#3b82f6)",
            }}
          >
            {user?.first_name?.[0]}
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;