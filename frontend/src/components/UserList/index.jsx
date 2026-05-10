import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  List,
  ListItem,
  Button,
  Box,
  Typography,
} from "@mui/material";

function UserList() {
  const [users, setUsers] =
    useState([]);

  const location =
    useLocation();

  // ================= LOAD USERS =================
  useEffect(() => {
    const fetchUsers =
      async () => {
        try {
          const res =
            await axios.get(
              "http://localhost:5000/user/list",
              {
                withCredentials: true,
              }
            );

          setUsers(res.data);
        } catch (err) {
          console.log(err);
        }
      };

    fetchUsers();
  }, []);

  return (
    <Box>
      <Typography
        variant="h5"
        sx={{
          p: 3,
          fontWeight: "bold",
          color: "white",
        }}
      >
        👥 Danh sách Users
      </Typography>

      <List>
        {users.map((user) => {
          const active =
            location.pathname.includes(
              user._id
            );

          return (
            <Box
              key={user._id}
              sx={{
                px: 2,
                pb: 2,
              }}
            >
              <ListItem
                sx={{
                  background:
                    active
                      ? "rgba(59,130,246,0.18)"
                      : "rgba(255,255,255,0.08)",

                  border:
                    "1px solid rgba(255,255,255,0.08)",

                  backdropFilter:
                    "blur(12px)",

                  borderRadius:
                    "20px",

                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.15)",

                  display: "flex",

                  justifyContent:
                    "space-between",

                  alignItems:
                    "center",

                  transition:
                    "0.3s",

                  color: "white",

                  "&:hover": {
                    transform:
                      "translateY(-2px)",

                    background:
                      "rgba(255,255,255,0.12)",
                  },
                }}
              >
                {/* LEFT */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems:
                      "center",
                    gap: 2,
                  }}
                >
                  {/* AVATAR */}
                  <Box
                    sx={{
                      width: 55,
                      height: 55,

                      borderRadius:
                        "50%",

                      background:
                        "linear-gradient(135deg,#3b82f6,#06b6d4)",

                      display: "flex",

                      justifyContent:
                        "center",

                      alignItems:
                        "center",

                      fontWeight:
                        "bold",

                      fontSize: 22,

                      color: "white",
                    }}
                  >
                    {user.first_name?.charAt(
                      0
                    )}
                  </Box>

                  {/* INFO */}
                  <Box>
                    <Typography
                      sx={{
                        fontWeight:
                          "bold",

                        fontSize:
                          "17px",
                      }}
                    >
                      {
                        user.first_name
                      }{" "}
                      {
                        user.last_name
                      }
                    </Typography>

                    <Typography
                      sx={{
                        color:
                          "#cbd5e1",

                        fontSize:
                          "14px",
                      }}
                    >
                      📍{" "}
                      {
                        user.location
                      }
                    </Typography>

                    <Typography
                      sx={{
                        color:
                          "#94a3b8",

                        fontSize:
                          "13px",
                      }}
                    >
                      💼{" "}
                      {
                        user.occupation
                      }
                    </Typography>
                  </Box>
                </Box>

                {/* BUTTON */}
                <Button
                  variant="contained"
                  component={Link}
                  to={`/photos/${user._id}`}
                  sx={{
                    borderRadius:
                      "12px",

                    textTransform:
                      "none",

                    fontWeight:
                      "bold",

                    px: 3,

                    background:
                      "linear-gradient(135deg,#2563eb,#3b82f6)",
                  }}
                >
                  Xem ảnh
                </Button>
              </ListItem>
            </Box>
          );
        })}
      </List>
    </Box>
  );
}

export default UserList;