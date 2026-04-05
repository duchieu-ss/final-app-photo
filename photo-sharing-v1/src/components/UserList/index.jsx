import React from "react";
import { Link, useLocation } from "react-router-dom";
import models from "../../modelData/models";
import { List, ListItem, ListItemText } from "@mui/material";

function UserList() {
  const users = models.userListModel();
  const location = useLocation();

  return (
    <div style={{ borderRight: "1px solid #ddd", height: "100vh" }}>
      <h3 style={{ padding: "15px" }}>👥 Danh sách Users</h3>

      <List>
        {users.map((user) => {
          const active = location.pathname.includes(user._id);

          return (
            <ListItem
              key={user._id}
              component={Link}
              to={`/users/${user._id}`}
              sx={{
                background: active ? "#e3f2fd" : "",
                "&:hover": { background: "#f5f5f5" },
                borderRadius: "10px",
                margin: "5px"
              }}
            >
              <ListItemText
                primary={`${user.first_name} ${user.last_name}`}
              />
            </ListItem>
          );
        })}
      </List>
    </div>
  );
}

export default UserList;