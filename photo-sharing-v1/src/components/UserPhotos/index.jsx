import React from "react";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Avatar
} from "@mui/material";

function UserPhotos() {
  const { userId } = useParams();

  // ✅ FIX 1: chống undefined
  const photos = models.photoOfUserModel(userId) || [];

  // ✅ FIX 2: nếu user không có ảnh
  if (photos.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        📭 Người dùng này chưa có ảnh
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "700px", margin: "auto" }}>
      {photos.map((photo) => (
        <Card
          key={photo._id}
          sx={{
            marginBottom: 4,
            borderRadius: "20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
          }}
        >
          {/* ✅ FIX 3: đường dẫn ảnh đúng chuẩn */}
          <CardMedia
            component="img"
            height="400"
            image={`/images/${photo.file_name}`}
          />

          <CardContent>
            <Typography variant="caption" color="text.secondary">
              📅 Đăng lúc: {new Date(photo.date_time).toLocaleString()}
            </Typography>

            <Typography sx={{ marginTop: 2, fontWeight: "bold" }}>
              💬 Bình luận (Comments)
            </Typography>

            {/* ✅ FIX 4: chống comments undefined */}
            {(photo.comments || []).map((c) => (
              <div
                key={c._id}
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "10px"
                }}
              >
                <Avatar>{c.user.first_name[0]}</Avatar>

                <div>
                  <Link to={`/users/${c.user._id}`}>
                    <b>
                      {c.user.first_name} {c.user.last_name}
                    </b>
                  </Link>

                  <Typography>{c.comment}</Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    ⏰ {new Date(c.date_time).toLocaleString()}
                  </Typography>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;