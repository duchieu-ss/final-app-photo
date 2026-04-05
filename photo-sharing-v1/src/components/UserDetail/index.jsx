import React from "react";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Avatar
} from "@mui/material";

function UserDetail() {
  const { userId } = useParams();
  const user = models.userModel(userId);

  if (!user) return <div>Không tìm thấy user</div>;

  return (
    <Card
      sx={{
        maxWidth: 600,
        margin: "30px auto",
        padding: 3,
        borderRadius: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
      }}
    >
      <CardContent sx={{ textAlign: "center" }}>
        <Avatar sx={{ width: 80, height: 80, margin: "auto" }}>
          {user.first_name[0]}
        </Avatar>

        <Typography variant="h5" sx={{ marginTop: 2 }}>
          {user.first_name} {user.last_name}
        </Typography>

        <Typography>📍 Địa chỉ: {user.location}</Typography>
        <Typography>💼 Nghề nghiệp: {user.occupation}</Typography>

        <Typography sx={{ marginTop: 2 }}>
          {user.description}
        </Typography>

        <Button
          variant="contained"
          sx={{ marginTop: 3, borderRadius: "20px" }}
          component={Link}
          to={`/photos/${user._id}`}
        >
          Xem ảnh (View Photos)
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;