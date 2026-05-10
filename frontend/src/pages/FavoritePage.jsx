import React, { useEffect, useState } from "react";
import axios from "axios";

function FavoritePage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= FETCH FAVORITES =================
  const fetchFavorites = async () => {
    try {
      // ✅ Dùng thẳng API /photos/favorite thay vì loop thủ công
      const res = await axios.get("http://localhost:5000/photos/favorite", {
        withCredentials: true,
      });
      setPhotos(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  // ================= UNLIKE =================
  const handleUnlike = async (photoId) => {
    try {
      await axios.post(
        `http://localhost:5000/photos/like/${photoId}`,
        {},
        { withCredentials: true }
      );
      setPhotos((prev) => prev.filter((p) => p._id !== photoId));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.mainBox}>
      <h1 style={styles.title}>❤️ Ảnh yêu thích</h1>

      {loading ? (
        <p style={styles.text}>⏳ Đang tải...</p>
      ) : photos.length === 0 ? (
        <div style={styles.emptyBox}>
          <div style={styles.emptyIcon}>💔</div>
          <p style={styles.emptyText}>Chưa có ảnh yêu thích</p>
          <p style={styles.emptySubText}>
            Hãy nhấn ❤️ vào các ảnh bạn thích để lưu vào đây
          </p>
        </div>
      ) : (
        <>
          <p style={styles.countText}>{photos.length} ảnh đã thích</p>
          <div style={styles.grid}>
            {photos.map((photo) => (
              <div
                key={photo._id}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector(".overlay").style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector(".overlay").style.opacity = 0;
                }}
              >
                <img
                  src={`http://localhost:5000/uploads/${photo.file_name}`}
                  alt=""
                  style={styles.image}
                />
                <div className="overlay" style={styles.overlay}>
                  <div style={styles.overlayInfo}>
                    <span style={styles.overlayName}>
                      {photo.user_id?.first_name} {photo.user_id?.last_name}
                    </span>
                    <span style={styles.overlayLikes}>
                      ❤️ {photo.likes?.length || 0}
                    </span>
                  </div>
                  <button
                    style={styles.unlikeBtn}
                    onClick={() => handleUnlike(photo._id)}
                  >
                    💔 Bỏ thích
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default FavoritePage;

const styles = {
  mainBox: {
    background: "rgba(255,255,255,0.06)",
    borderRadius: "28px",
    padding: "35px",
    color: "white",
    minHeight: "300px",
  },
  title: {
    fontSize: "32px",
    marginBottom: "8px",
  },
  countText: {
    color: "#94a3b8",
    marginBottom: "24px",
    fontSize: "15px",
  },
  text: { color: "#cbd5e1" },
  emptyBox: {
    textAlign: "center",
    padding: "60px 20px",
  },
  emptyIcon: { fontSize: "60px", marginBottom: "16px" },
  emptyText: {
    color: "white",
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  emptySubText: { color: "#94a3b8", fontSize: "15px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },
  card: {
    overflow: "hidden",
    borderRadius: "18px",
    position: "relative",
    cursor: "pointer",
  },
  image: {
    width: "100%",
    height: "260px",
    objectFit: "cover",
    display: "block",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    background: "linear-gradient(transparent, rgba(0,0,0,0.78))",
    padding: "20px 16px 16px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    opacity: 0,
    transition: "opacity 0.3s ease",
  },
  overlayInfo: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  overlayName: { color: "white", fontWeight: "bold", fontSize: "14px" },
  overlayLikes: { color: "#fca5a5", fontSize: "13px" },
  unlikeBtn: {
    border: "none",
    background: "rgba(239,68,68,0.85)",
    color: "white",
    padding: "6px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "13px",
    alignSelf: "flex-start",
  },
};