import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage({ user }) {
  const navigate = useNavigate();

  // ================= STATES =================
  const [photos, setPhotos] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [commentText, setCommentText] = useState({});
  const [selectedUserId, setSelectedUserId] = useState(null);

  // ================= FETCH =================
  useEffect(() => {
    fetchFeed();
    fetchUsers();
  }, []);

  const fetchFeed = async () => {
    try {
      const res = await axios.get("http://localhost:5000/photos/feed", {
        withCredentials: true,
      });

      setPhotos(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users", {
        withCredentials: true,
      });

      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= FILTER =================
  const filteredPhotos = photos.filter((photo) => {
    if (!photo.user_id) return false;

    const fullName =
      `${photo.user_id?.first_name || ""} ${
        photo.user_id?.last_name || ""
      }`;

    const matchSearch = fullName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchUser = selectedUserId
      ? photo.user_id?._id === selectedUserId
      : true;

    return matchSearch && matchUser;
  });

  // ================= LIKE =================
  const handleLike = async (photoId) => {
    try {
      await axios.post(
        `http://localhost:5000/photos/like/${photoId}`,
        {},
        { withCredentials: true }
      );

      fetchFeed();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= COMMENT =================
  const handleComment = async (photoId) => {
    try {
      if (!commentText[photoId]) return;

      await axios.post(
        `http://localhost:5000/commentsOfPhoto/${photoId}`,
        {
          comment: commentText[photoId],
        },
        {
          withCredentials: true,
        }
      );

      setCommentText({
        ...commentText,
        [photoId]: "",
      });

      fetchFeed();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* ================= USER SIDEBAR ================= */}
      <div style={styles.userList}>
        <div style={styles.userTop}>
          <h3 style={styles.userListTitle}>👥 Người dùng</h3>

          <div style={styles.userCount}>
            {users.length} users
          </div>
        </div>

        {/* SEARCH USER */}
        <input
          type="text"
          placeholder="🔍 Tìm người dùng..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedUserId(null);
          }}
          style={styles.userSearch}
        />

        {/* ALL POSTS */}
        <div
          style={{
            ...styles.userItem,
            ...(selectedUserId === null
              ? styles.userItemActive
              : {}),
          }}
          onClick={() => setSelectedUserId(null)}
        >
          <div
            style={{
              ...styles.userItemAvatar,
              background:
                "linear-gradient(135deg,#2563eb,#3b82f6)",
            }}
          >
            🌐
          </div>

          <div style={styles.userItemInfo}>
            <span style={styles.userItemName}>
              Tất cả bài đăng
            </span>

            <span style={styles.userItemSub}>
              📸 {photos.length} bài đăng
            </span>
          </div>
        </div>

        {/* USERS */}
        {users
          .filter((u) => {
            const fullName =
              `${u.first_name || ""} ${
                u.last_name || ""
              }`.toLowerCase();

            return fullName.includes(search.toLowerCase());
          })
          .map((u) => {
            const userPostCount = photos.filter(
              (p) => p.user_id?._id === u._id
            ).length;

            return (
              <div
                key={u._id}
                style={{
                  ...styles.userItem,
                  ...(selectedUserId === u._id
                    ? styles.userItemActive
                    : {}),
                }}
                onClick={() => setSelectedUserId(u._id)}
              >
                <div style={styles.userItemAvatar}>
                  {u.first_name?.charAt(0)?.toUpperCase()}
                </div>

                <div style={styles.userItemInfo}>
                  <span style={styles.userItemName}>
                    {u.first_name} {u.last_name}
                  </span>

                  <span style={styles.userItemSub}>
                    📸 {userPostCount} bài đăng
                  </span>
                </div>
              </div>
            );
          })}
      </div>

      {/* ================= MAIN ================= */}
      <div style={styles.container}>
        {/* WELCOME */}
        {!selectedUserId && (
          <div style={styles.welcomeBox}>
            <div>
              <h1 style={styles.title}>
                Xin chào {user?.first_name} 👋
              </h1>

              <p style={styles.subtitle}>
                Chào mừng quay trở lại Photo Sharing App
              </p>
            </div>

            <div style={styles.avatar}>
              {user?.first_name?.charAt(0)}
            </div>
          </div>
        )}

        {/* SELECTED USER */}
        {selectedUserId && (
          <div style={styles.selectedUserHeader}>
            <div style={styles.selectedUserAvatar}>
              {
                users.find((u) => u._id === selectedUserId)
                  ?.first_name?.charAt(0)
              }
            </div>

            <div>
              <h2 style={styles.selectedUserName}>
                {
                  users.find((u) => u._id === selectedUserId)
                    ?.first_name
                }{" "}
                {
                  users.find((u) => u._id === selectedUserId)
                    ?.last_name
                }
              </h2>

              <p style={styles.selectedUserSub}>
                {filteredPhotos.length} bài đăng
              </p>
            </div>

            <button
              style={styles.viewProfileBtn}
              onClick={() =>
                navigate(`/photos/${selectedUserId}`)
              }
            >
              Xem trang cá nhân →
            </button>
          </div>
        )}

        {/* FEED */}
        <div style={styles.feed}>
          {filteredPhotos.length === 0 ? (
            <div style={styles.emptyBox}>
              <p style={styles.emptyText}>
                📭 Không có bài đăng nào
              </p>
            </div>
          ) : (
            filteredPhotos.map((photo) => (
              <div key={photo._id} style={styles.card}>
                {/* HEADER */}
                <div style={styles.cardHeader}>
                  <div
                    style={styles.userInfo}
                    onClick={() =>
                      navigate(`/photos/${photo.user_id._id}`)
                    }
                  >
                    <div style={styles.userAvatar}>
                      {photo.user_id?.first_name?.charAt(0)}
                    </div>

                    <div>
                      <h3 style={styles.userName}>
                        {photo.user_id?.first_name}{" "}
                        {photo.user_id?.last_name}
                      </h3>

                      <p style={styles.date}>
                        {new Date(
                          photo.date_time
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* IMAGE */}
                <img
                  src={`http://localhost:5000/uploads/${photo.file_name}`}
                  alt=""
                  style={styles.image}
                />

                {/* CAPTION */}
                {photo.caption && (
                  <p style={styles.caption}>
                    {photo.caption}
                  </p>
                )}

                {/* ACTIONS */}
                <div style={styles.actionRow}>
                  <button
                    style={styles.likeBtn}
                    onClick={() => handleLike(photo._id)}
                  >
                    ❤️ {photo.likes?.length || 0}
                  </button>

                  <button style={styles.commentBtn}>
                    💬 {photo.comments?.length || 0}
                  </button>
                </div>

                {/* COMMENT INPUT */}
                <div style={styles.commentInputBox}>
                  <input
                    type="text"
                    placeholder="Viết bình luận..."
                    value={commentText[photo._id] || ""}
                    onChange={(e) =>
                      setCommentText({
                        ...commentText,
                        [photo._id]: e.target.value,
                      })
                    }
                    style={styles.commentInput}
                  />

                  <button
                    style={styles.sendBtn}
                    onClick={() =>
                      handleComment(photo._id)
                    }
                  >
                    Gửi
                  </button>
                </div>

                {/* COMMENTS */}
                <div>
                  {photo.comments?.map((comment) => (
                    <div
                      key={comment._id}
                      style={styles.comment}
                    >
                      <b>
                        {comment.user_id?.first_name}{" "}
                        {comment.user_id?.last_name}
                      </b>
                      : {comment.comment}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;

const styles = {
  wrapper: {
    display: "flex",
    gap: "24px",
    alignItems: "flex-start",
    width: "100%",
  },

  // ===== USER LIST =====
  userList: {
    width: "260px",
    flexShrink: 0,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    padding: "20px 14px",
    position: "sticky",
    top: "20px",
    maxHeight: "calc(100vh - 120px)",
    overflowY: "auto",
  },

  userTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
  },

  userListTitle: {
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
  },

  userCount: {
    color: "#94a3b8",
    fontSize: "12px",
    background: "rgba(255,255,255,0.08)",
    padding: "4px 10px",
    borderRadius: "999px",
  },

  userSearch: {
    width: "100%",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    outline: "none",
    marginBottom: "16px",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    fontSize: "14px",
    boxSizing: "border-box",
  },

  userItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px",
    borderRadius: "14px",
    cursor: "pointer",
    marginBottom: "8px",
    transition: "0.2s",
  },

  userItemActive: {
    background: "rgba(59,130,246,0.25)",
    border: "1px solid rgba(59,130,246,0.4)",
  },

  userItemAvatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#3b82f6,#06b6d4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    flexShrink: 0,
  },

  userItemInfo: {
    display: "flex",
    flexDirection: "column",
  },

  userItemName: {
    color: "white",
    fontSize: "14px",
    fontWeight: "600",
  },

  userItemSub: {
    color: "#94a3b8",
    fontSize: "12px",
    marginTop: "2px",
  },

  // ===== MAIN =====
  container: {
    flex: 1,
    minWidth: 0,
    maxWidth: "860px",
    paddingBottom: "40px",
  },

  welcomeBox: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    padding: "30px",
    marginBottom: "25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "white",
    fontSize: "38px",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#cbd5e1",
    fontSize: "16px",
  },

  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#2563eb,#3b82f6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontSize: "28px",
    fontWeight: "bold",
  },

  selectedUserHeader: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    padding: "24px 28px",
    marginBottom: "25px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  selectedUserAvatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#3b82f6,#06b6d4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "24px",
  },

  selectedUserName: {
    color: "white",
    margin: 0,
    fontSize: "22px",
  },

  selectedUserSub: {
    color: "#94a3b8",
    marginTop: "4px",
    fontSize: "14px",
  },

  viewProfileBtn: {
    marginLeft: "auto",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    padding: "10px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  // ===== FEED =====
  feed: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  },

  emptyBox: {
    textAlign: "center",
    padding: "60px",
    background: "rgba(255,255,255,0.06)",
    borderRadius: "24px",
  },

  emptyText: {
    color: "#94a3b8",
    fontSize: "20px",
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    overflow: "hidden",
    padding: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },

  cardHeader: {
    marginBottom: "20px",
  },

  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    cursor: "pointer",
  },

  userAvatar: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background:
      "linear-gradient(135deg,#3b82f6,#06b6d4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "22px",
  },

  userName: {
    color: "white",
    margin: 0,
  },

  date: {
    color: "#cbd5e1",
    marginTop: "4px",
    fontSize: "13px",
  },

  image: {
    width: "100%",
    borderRadius: "20px",
    marginBottom: "15px",
    maxHeight: "600px",
    objectFit: "cover",
  },

  caption: {
    color: "white",
    marginBottom: "15px",
    lineHeight: "1.5",
  },

  actionRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
  },

  likeBtn: {
    border: "none",
    background: "rgba(255,255,255,0.1)",
    color: "white",
    padding: "10px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  commentBtn: {
    border: "none",
    background: "rgba(255,255,255,0.1)",
    color: "white",
    padding: "10px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  commentInputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  commentInput: {
    flex: 1,
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    outline: "none",
  },

  sendBtn: {
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    background:
      "linear-gradient(135deg,#2563eb,#3b82f6)",
    color: "white",
  },

  comment: {
    background: "rgba(255,255,255,0.06)",
    padding: "12px",
    borderRadius: "12px",
    color: "white",
    marginBottom: "10px",
    lineHeight: "1.5",
  },
};