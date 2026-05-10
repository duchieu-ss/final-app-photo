import React from "react";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
 Typography,
} from "@mui/material";

import {
  Home,
  PhotoLibrary,
  Favorite,
  Settings,
  Logout,
} from "@mui/icons-material";

import {
  NavLink,
  useLocation,
} from "react-router-dom";

const drawerWidth = 260;

function Sidebar({
  onLogout,
}) {
  const location = useLocation();

  const menuItems = [
    {
      text: "Trang chủ",
      icon: <Home />,
      path: "/",
    },

    {
      text: "Photos",
      icon: <PhotoLibrary />,
      path: "/myphotos",
    },

    {
      text: "Yêu thích",
      icon: <Favorite />,
      path: "/favorites",
    },

    {
      text: "Cài đặt",
      icon: <Settings />,
      path: "/settings",
    },

    {
      text: "Đăng xuất",
      icon: <Logout />,
      action: onLogout,
    },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,

        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,

          boxSizing: "border-box",

          background:
            "linear-gradient(180deg,#0f172a,#1e293b)",

          color: "white",

          borderRight:
            "1px solid rgba(255,255,255,0.08)",
        },
      }}
    >
      <Toolbar>
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",

            letterSpacing: 1,
          }}
        >
          PHOTO APP 📸
        </Typography>
      </Toolbar>

      <Box sx={{ px: 2 }}>
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              component={
                item.path
                  ? NavLink
                  : "button"
              }
              to={item.path || ""}
              onClick={item.action}
              selected={
                item.path &&
                location.pathname ===
                  item.path
              }
              sx={{
                borderRadius: "14px",

                mb: 1,

                color: "white",

                transition: "0.3s",

                "&.Mui-selected": {
                  background:
                    "linear-gradient(135deg,#2563eb,#3b82f6)",

                  boxShadow:
                    "0 8px 20px rgba(37,99,235,0.35)",
                },

                "&:hover": {
                  background:
                    "rgba(255,255,255,0.08)",

                  transform:
                    "translateX(4px)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "white",
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}

export default Sidebar;