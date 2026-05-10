import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

function SettingsPage() {
  const [formData, setFormData] =
    useState({
      first_name: "",
      last_name: "",
      location: "",
      description: "",
      occupation: "",
      login_name: "",
      password: "",
    });

  // ================= LOAD CURRENT USER =================
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser =
    async () => {
      try {
        const res =
          await axios.get(
            "http://localhost:5000/admin/current",
            {
              withCredentials: true,
            }
          );

        setFormData({
          first_name:
            res.data.first_name ||
            "",

          last_name:
            res.data.last_name ||
            "",

          location:
            res.data.location ||
            "",

          description:
            res.data.description ||
            "",

          occupation:
            res.data.occupation ||
            "",

          login_name:
            res.data.login_name ||
            "",

          password: "",
        });
      } catch (err) {
        console.log(err);
      }
    };

  // ================= INPUT CHANGE =================
  const handleChange = (
    e
  ) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // ================= SAVE =================
  const handleSave =
    async () => {
      try {
        await axios.put(
          "http://localhost:5000/user/update",
          formData,
          {
            withCredentials: true,
          }
        );

        alert(
          "✅ Cập nhật thành công"
        );
      } catch (err) {
        console.log(err);

        alert(
          "❌ Cập nhật thất bại"
        );
      }
    };

  return (
    <div style={styles.mainBox}>
      <h1 style={styles.title}>
        ⚙️ Settings
      </h1>

      <div style={styles.form}>
        <input
          type="text"
          name="first_name"
          placeholder="First Name"
          value={
            formData.first_name
          }
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="last_name"
          placeholder="Last Name"
          value={
            formData.last_name
          }
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={
            formData.location
          }
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="occupation"
          placeholder="Occupation"
          value={
            formData.occupation
          }
          onChange={handleChange}
          style={styles.input}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={
            formData.description
          }
          onChange={handleChange}
          style={
            styles.textarea
          }
        />

        <input
          type="text"
          name="login_name"
          placeholder="Login Name"
          value={
            formData.login_name
          }
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={
            formData.password
          }
          onChange={handleChange}
          style={styles.input}
        />

        <button
          onClick={handleSave}
          style={styles.button}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;

const styles = {
  mainBox: {
    background:
      "rgba(255,255,255,0.06)",

    borderRadius: "28px",

    padding: "35px",

    color: "white",

    minHeight: "500px",

    backdropFilter:
      "blur(12px)",

    border:
      "1px solid rgba(255,255,255,0.08)",
  },

  title: {
    fontSize: "32px",

    marginBottom: "25px",
  },

  form: {
    display: "flex",

    flexDirection:
      "column",

    gap: "15px",
  },

  input: {
    padding: "14px",

    borderRadius: "12px",

    border: "none",

    outline: "none",

    fontSize: "15px",
  },

  textarea: {
    padding: "14px",

    borderRadius: "12px",

    border: "none",

    outline: "none",

    minHeight: "120px",

    fontSize: "15px",
  },

  button: {
    padding: "14px",

    borderRadius: "14px",

    border: "none",

    background:
      "#3b82f6",

    color: "white",

    fontWeight: "bold",

    cursor: "pointer",

    marginTop: "10px",
  },
};