import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import {
  BrowserRouter,
  Routes,
 Route,
  Navigate,
} from "react-router-dom";

import { Box } from "@mui/material";

import LoginRegister from "./components/LoginRegister";

import Sidebar from "./components/Sidebar/Sidebar";
import TopBar from "./components/TopBar";

// PAGES
import HomePage from "./pages/HomePage";
import MyPhotosPage from "./pages/MyPhotosPage";
import FavoritePage from "./pages/FavoritePage";
import SettingsPage from "./pages/SettingsPage";

// USER PHOTOS
import UserPhotos from "./components/UserPhotos";

const drawerWidth = 260;

// ================= MAIN LAYOUT =================
function MainLayout({
  user,
  onLogout,
}) {
  return (
    <BrowserRouter>
      <Box
        sx={{
          display: "flex",

          minHeight: "100vh",

          background:
            "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        }}
      >
        {/* SIDEBAR */}
        <Sidebar
          onLogout={onLogout}
        />

        {/* MAIN */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,

            ml: `${drawerWidth}px`,
          }}
        >
          {/* TOPBAR */}
          <TopBar user={user} />

          {/* CONTENT */}
          <Box sx={{ p: 4 }}>
            <Routes>
              {/* HOME */}
              <Route
                path="/"
                element={
                  <HomePage
                    user={user}
                  />
                }
              />

              {/* MY PHOTOS */}
              <Route
                path="/myphotos"
                element={
                  <MyPhotosPage />
                }
              />

              {/* FAVORITES */}
              <Route
                path="/favorites"
                element={
                  <FavoritePage />
                }
              />

              {/* SETTINGS */}
              <Route
                path="/settings"
                element={
                  <SettingsPage />
                }
              />

              {/* USER PHOTOS */}
              <Route
                path="/photos/:userId"
                element={
                  <UserPhotos />
                }
              />

              {/* DEFAULT */}
              <Route
                path="*"
                element={
                  <Navigate to="/" />
                }
              />
            </Routes>
          </Box>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

// ================= APP =================
export default function App() {
  const [user, setUser] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  // ================= CHECK LOGIN =================
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin =
    async () => {
      try {
        const res =
          await axios.get(
            "http://localhost:5000/admin/current",
            {
              withCredentials: true,
            }
          );

        setUser(res.data);
      } catch (err) {
        console.log(
          "Chưa đăng nhập"
        );
      } finally {
        setLoading(false);
      }
    };

  // ================= LOGIN SUCCESS =================
  const handleLogin = (
    data
  ) => {
    setUser(data);
  };

  // ================= LOGOUT =================
  const handleLogout =
    async () => {
      try {
        await axios.post(
          "http://localhost:5000/admin/logout",
          {},
          {
            withCredentials: true,
          }
        );

        setUser(null);
      } catch (err) {
        console.log(err);
      }
    };

  // ================= LOADING =================
  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",

          display: "flex",

          justifyContent:
            "center",

          alignItems:
            "center",

          background:
            "linear-gradient(135deg,#020617,#0f172a,#1e293b)",

          color: "white",

          fontSize: "24px",

          fontWeight: "bold",
        }}
      >
        ⏳ Loading...
      </Box>
    );
  }

  // ================= NOT LOGIN =================
  if (!user) {
    return (
      <LoginRegister
        onLogin={handleLogin}
      />
    );
  }

  // ================= LOGIN SUCCESS =================
  return (
    <MainLayout
      user={user}
      onLogout={handleLogout}
    />
  );
}