import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

function MyPhotosPage() {
  const [photos, setPhotos] =
    useState([]);

  const [user, setUser] =
    useState(null);

  // ================= LOAD =================
  useEffect(() => {
    const fetchData =
      async () => {
        try {
          // CURRENT USER
          const userRes =
            await axios.get(
              "http://localhost:5000/admin/current",
              {
                withCredentials: true,
              }
            );

          setUser(userRes.data);

          // USER PHOTOS
          const photoRes =
            await axios.get(
              `http://localhost:5000/photosOfUser/${userRes.data._id}`,
              {
                withCredentials: true,
              }
            );

          setPhotos(photoRes.data);
        } catch (err) {
          console.log(err);
        }
      };

    fetchData();
  }, []);

  return (
    <div style={styles.mainBox}>
      <h1 style={styles.title}>
        📸 Ảnh của tôi
      </h1>

      {photos.length === 0 ? (
        <p style={styles.text}>
          Bạn chưa có ảnh nào
        </p>
      ) : (
        <div style={styles.grid}>
          {photos.map((photo) => (
            <div
              key={photo._id}
              style={styles.card}
            >
              <img
                src={`http://localhost:5000/uploads/${photo.file_name}`}
                alt=""
                style={styles.image}
              />

              <p style={styles.date}>
                {new Date(
                  photo.date_time
                ).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyPhotosPage;

const styles = {
  mainBox: {
    background:
      "rgba(255,255,255,0.06)",

    borderRadius: "28px",

    padding: "35px",

    color: "white",

    minHeight: "300px",

    backdropFilter: "blur(12px)",

    border:
      "1px solid rgba(255,255,255,0.08)",
  },

  title: {
    fontSize: "32px",

    marginBottom: "20px",
  },

  text: {
    color: "#cbd5e1",

    fontSize: "16px",
  },

  grid: {
    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fill,minmax(250px,1fr))",

    gap: "20px",
  },

  card: {
    background:
      "rgba(255,255,255,0.08)",

    borderRadius: "20px",

    overflow: "hidden",

    border:
      "1px solid rgba(255,255,255,0.08)",
  },

  image: {
    width: "100%",

    height: "250px",

    objectFit: "cover",
  },

  date: {
    padding: "12px",

    color: "#cbd5e1",

    fontSize: "14px",
  },
};