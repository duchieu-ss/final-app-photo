import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  useParams,
  Link,
} from "react-router-dom";

import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Avatar,
  Box,
  IconButton,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";

function UserPhotos() {
  const { userId } =
    useParams();

  const [photos, setPhotos] =
    useState([]);

  const [newComments,
    setNewComments] =
    useState({});

  const [uploading,
    setUploading] =
    useState(false);

  // ================= LOAD PHOTOS =================
  const fetchPhotos =
    async () => {
      try {
        const res =
          await axios.get(
            `http://localhost:5000/photosOfUser/${userId}`,
            {
              withCredentials: true,
            }
          );

        setPhotos(res.data);
      } catch (err) {
        console.log(err);
      }
    };

  useEffect(() => {
    fetchPhotos();
  }, [userId]);

  // ================= UPLOAD PHOTO =================
  const handleUpload =
    async (e) => {
      try {
        const file =
          e.target.files[0];

        if (!file) return;

        // CHECK IMAGE
        if (
          !file.type.startsWith(
            "image/"
          )
        ) {
          alert(
            "Chỉ được upload ảnh"
          );

          return;
        }

        setUploading(true);

        const formData =
          new FormData();

        formData.append(
          "photo",
          file
        );

        await axios.post(
          "http://localhost:5000/photos/new",
          formData,
          {
            withCredentials: true,
          }
        );

        alert(
          "✅ Upload thành công"
        );

        fetchPhotos();
      } catch (err) {
        console.log(err);

        alert(
          "❌ Upload thất bại"
        );
      } finally {
        setUploading(false);
      }
    };

  // ================= LIKE =================
  const handleLike =
    async (photoId) => {
      try {
        await axios.post(
          `http://localhost:5000/photos/like/${photoId}`,
          {},
          {
            withCredentials: true,
          }
        );

        fetchPhotos();
      } catch (err) {
        console.log(err);
      }
    };

  // ================= ADD COMMENT =================
  const handleAddComment =
    async (photoId) => {
      try {
        const comment =
          newComments[photoId];

        if (
          !comment ||
          comment.trim() === ""
        ) {
          alert(
            "Comment không được rỗng"
          );

          return;
        }

        await axios.post(
          `http://localhost:5000/commentsOfPhoto/${photoId}`,
          {
            comment,
          },
          {
            withCredentials: true,
          }
        );

        // CLEAR INPUT
        setNewComments({
          ...newComments,

          [photoId]: "",
        });

        fetchPhotos();
      } catch (err) {
        console.log(err);

        alert(
          "Không thể thêm comment"
        );
      }
    };

  // ================= EMPTY =================
  if (photos.length === 0) {
    return (
      <Box
        sx={{
          color: "white",

          textAlign: "center",

          mt: 10,
        }}
      >
        {/* UPLOAD CARD */}
        <Box
          sx={{
            mb: 5,

            p: 5,

            borderRadius:
              "30px",

            background:
              "rgba(255,255,255,0.08)",

            backdropFilter:
              "blur(14px)",

            border:
              "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Typography
            sx={{
              fontSize: "24px",

              fontWeight:
                "bold",

              mb: 3,
            }}
          >
            📸 Upload ảnh đầu tiên
          </Typography>

          <Button
            variant="contained"
            component="label"
            startIcon={
              <AddPhotoAlternateIcon />
            }
            sx={{
              px: 4,

              py: 1.5,

              borderRadius:
                "14px",

              textTransform:
                "none",

              fontWeight:
                "bold",
            }}
          >
            Chọn ảnh

            <input
              hidden
              type="file"
              accept="image/*"
              onChange={
                handleUpload
              }
            />
          </Button>

          {uploading && (
            <Box sx={{ mt: 3 }}>
              <CircularProgress />
            </Box>
          )}
        </Box>

        <Typography
          sx={{
            fontSize: "28px",

            fontWeight: "bold",
          }}
        >
          📭 Người dùng này
          chưa có ảnh
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: "900px",

        margin: "auto",

        display: "flex",

        flexDirection:
          "column",

        gap: 5,
      }}
    >
      {/* ================= UPLOAD BOX ================= */}
      <Box
        sx={{
          p: 4,

          borderRadius: "28px",

          background:
            "rgba(255,255,255,0.08)",

          backdropFilter:
            "blur(14px)",

          border:
            "1px solid rgba(255,255,255,0.08)",

          boxShadow:
            "0 15px 40px rgba(0,0,0,0.25)",

          display: "flex",

          justifyContent:
            "space-between",

          alignItems:
            "center",
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "white",

              fontWeight:
                "bold",

              fontSize: "22px",
            }}
          >
            📸 Đăng ảnh mới
          </Typography>

          <Typography
            sx={{
              color: "#cbd5e1",

              mt: 1,
            }}
          >
            Chia sẻ khoảnh khắc của bạn
          </Typography>
        </Box>

        <Button
          variant="contained"
          component="label"
          startIcon={
            <AddPhotoAlternateIcon />
          }
          sx={{
            px: 4,

            py: 1.5,

            borderRadius:
              "14px",

            textTransform:
              "none",

            fontWeight:
              "bold",
          }}
        >
          Upload

          <input
            hidden
            type="file"
            accept="image/*"
            onChange={
              handleUpload
            }
          />
        </Button>
      </Box>

      {/* LOADING */}
      {uploading && (
        <Box
          sx={{
            display: "flex",

            justifyContent:
              "center",
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {/* ================= PHOTOS ================= */}
      {photos.map((photo) => (
        <Card
          key={photo._id}
          sx={{
            borderRadius: "30px",

            overflow: "hidden",

            background:
              "rgba(255,255,255,0.08)",

            backdropFilter:
              "blur(14px)",

            border:
              "1px solid rgba(255,255,255,0.08)",

            boxShadow:
              "0 15px 40px rgba(0,0,0,0.35)",
          }}
        >
          {/* IMAGE */}
          <CardMedia
            component="img"
            image={`http://localhost:5000/uploads/${photo.file_name}`}
            sx={{
              width: "100%",

              maxHeight: "700px",

              objectFit:
                "cover",
            }}
          />

          <CardContent
            sx={{
              p: 4,
            }}
          >
            {/* ACTIONS */}
            <Box
              sx={{
                display: "flex",

                alignItems:
                  "center",

                gap: 3,

                mb: 3,
              }}
            >
              {/* LIKE */}
              <Box
                sx={{
                  display: "flex",

                  alignItems:
                    "center",
                }}
              >
                <IconButton
                  onClick={() =>
                    handleLike(
                      photo._id
                    )
                  }
                >
                  <FavoriteIcon
                    sx={{
                      color:
                        "#ef4444",
                    }}
                  />
                </IconButton>

                <Typography
                  sx={{
                    color:
                      "white",
                  }}
                >
                  {
                    photo.likes
                      ?.length || 0
                  }
                </Typography>
              </Box>

              {/* COMMENTS */}
              <Box
                sx={{
                  display: "flex",

                  alignItems:
                    "center",
                }}
              >
                <ChatBubbleOutlineIcon
                  sx={{
                    color:
                      "white",

                    mr: 1,
                  }}
                />

                <Typography
                  sx={{
                    color:
                      "white",
                  }}
                >
                  {
                    (
                      photo.comments ||
                      []
                    ).length
                  }
                </Typography>
              </Box>
            </Box>

            {/* DATE */}
            <Typography
              variant="caption"
              sx={{
                color: "#cbd5e1",
              }}
            >
              📅{" "}
              {new Date(
                photo.date_time
              ).toLocaleString()}
            </Typography>

            {/* COMMENTS TITLE */}
            <Typography
              sx={{
                color: "white",

                fontWeight:
                  "bold",

                fontSize: "22px",

                mt: 4,

                mb: 3,
              }}
            >
              💬 Bình luận
            </Typography>

            {/* COMMENTS */}
            {(photo.comments ||
              []).map((c) => (
              <Box
                key={c._id}
                sx={{
                  display: "flex",

                  gap: 2,

                  mb: 2,

                  p: 2,

                  borderRadius:
                    "18px",

                  background:
                    "rgba(255,255,255,0.08)",
                }}
              >
                <Avatar
                  sx={{
                    background:
                      "linear-gradient(135deg,#2563eb,#7c3aed)",
                  }}
                >
                  {
                    c.user_id
                      ?.first_name?.[0]
                  }
                </Avatar>

                <Box>
                  <Link
                    to={`/photos/${c.user_id?._id}`}
                    style={{
                      color:
                        "#93c5fd",

                      textDecoration:
                        "none",

                      fontWeight:
                        "bold",
                    }}
                  >
                    {
                      c.user_id
                        ?.first_name
                    }{" "}
                    {
                      c.user_id
                        ?.last_name
                    }
                  </Link>

                  <Typography
                    sx={{
                      color:
                        "white",

                      mt: 0.5,
                    }}
                  >
                    {c.comment}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      color:
                        "#94a3b8",
                    }}
                  >
                    ⏰{" "}
                    {new Date(
                      c.date_time
                    ).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            ))}

            {/* ADD COMMENT */}
            <Box
              sx={{
                display: "flex",

                gap: 2,

                mt: 4,
              }}
            >
              <TextField
                fullWidth
                placeholder="Nhập bình luận..."
                value={
                  newComments[
                    photo._id
                  ] || ""
                }
                onChange={(e) =>
                  setNewComments({
                    ...newComments,

                    [photo._id]:
                      e.target
                        .value,
                  })
                }
                sx={{
                  background:
                    "white",

                  borderRadius:
                    "12px",
                }}
              />

              <Button
                variant="contained"
                onClick={() =>
                  handleAddComment(
                    photo._id
                  )
                }
              >
                Gửi
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;