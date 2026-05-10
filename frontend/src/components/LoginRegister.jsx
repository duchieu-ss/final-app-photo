import { useState } from "react";
import axios from "axios";

export default function LoginRegister({
  onLogin,
}) {
  // =========================
  // TAB
  // =========================
  const [isLogin, setIsLogin] =
    useState(true);

  // =========================
  // LOGIN DATA
  // =========================
  const [loginData, setLoginData] =
    useState({
      login_name: "",
      password: "",
    });

  // =========================
  // REGISTER DATA
  // =========================
  const [
    registerData,
    setRegisterData,
  ] = useState({
    first_name: "",
    last_name: "",
    location: "",
    description: "",
    occupation: "",
    login_name: "",
    password: "",
    confirmPassword: "",
  });

  // =========================
  // MESSAGE
  // =========================
  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // =========================
  // LOGIN
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      setMessage("");

      const res = await axios.post(
        "http://localhost:5000/admin/login",
        {
          login_name:
            loginData.login_name,

          password:
            loginData.password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);

      if (onLogin) {
        onLogin(res.data);
      }
    } catch (err) {
      console.log(err);

      setMessage(
        err.response?.data ||
          "❌ Đăng nhập thất bại"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REGISTER
  // =========================
  const handleRegister = async (
    e
  ) => {
    e.preventDefault();

    // VALIDATE
    if (
      !registerData.first_name ||
      !registerData.last_name ||
      !registerData.login_name ||
      !registerData.password
    ) {
      setMessage(
        "❌ Vui lòng nhập đầy đủ thông tin bắt buộc"
      );

      return;
    }

    // PASSWORD CHECK
    if (
      registerData.password !==
      registerData.confirmPassword
    ) {
      setMessage(
        "❌ Mật khẩu nhập lại không khớp"
      );

      return;
    }

    try {
      setLoading(true);

      setMessage("");

      const res = await axios.post(
        "http://localhost:5000/user",
        {
          first_name:
            registerData.first_name,

          last_name:
            registerData.last_name,

          location:
            registerData.location,

          description:
            registerData.description,

          occupation:
            registerData.occupation,

          login_name:
            registerData.login_name,

          password:
            registerData.password,
        }
      );

      console.log(res.data);

      setMessage(
        "✅ Đăng ký thành công"
      );

      // RESET FORM
      setRegisterData({
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "",
        login_name: "",
        password: "",
        confirmPassword: "",
      });

      // SWITCH LOGIN
      setTimeout(() => {
        setIsLogin(true);

        setMessage("");
      }, 1500);
    } catch (err) {
      console.log(err);

      setMessage(
        err.response?.data ||
          "❌ Lỗi server"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* BACKGROUND */}
      <div style={styles.glow1}></div>

      <div style={styles.glow2}></div>

      {/* CARD */}
      <div style={styles.card}>
        <h1 style={styles.logo}>
          PHOTO APP
        </h1>

        <p style={styles.subtitle}>
          {isLogin
            ? "Chào mừng quay trở lại 👋"
            : "Tạo tài khoản mới 🚀"}
        </p>

        {/* TAB */}
        <div style={styles.tabBox}>
          <button
            onClick={() => {
              setIsLogin(true);
              setMessage("");
            }}
            style={{
              ...styles.tabBtn,
              background: isLogin
                ? "linear-gradient(135deg,#2563eb,#3b82f6)"
                : "transparent",
            }}
          >
            Đăng nhập
          </button>

          <button
            onClick={() => {
              setIsLogin(false);
              setMessage("");
            }}
            style={{
              ...styles.tabBtn,
              background: !isLogin
                ? "linear-gradient(135deg,#2563eb,#3b82f6)"
                : "transparent",
            }}
          >
            Đăng ký
          </button>
        </div>

        {/* LOGIN */}
        {isLogin ? (
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={
                loginData.login_name
              }
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  login_name:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="password"
              placeholder="Mật khẩu"
              value={
                loginData.password
              }
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <button
              type="submit"
              style={styles.button}
              disabled={loading}
            >
              {loading
                ? "Đang đăng nhập..."
                : "Đăng nhập"}
            </button>
          </form>
        ) : (
          // REGISTER
          <form
            onSubmit={handleRegister}
          >
            <input
              type="text"
              placeholder="Tên"
              value={
                registerData.first_name
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  first_name:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Họ"
              value={
                registerData.last_name
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  last_name:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Địa chỉ"
              value={
                registerData.location
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  location:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Mô tả"
              value={
                registerData.description
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  description:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Nghề nghiệp"
              value={
                registerData.occupation
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  occupation:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={
                registerData.login_name
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  login_name:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="password"
              placeholder="Mật khẩu"
              value={
                registerData.password
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  password:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <input
              type="password"
              placeholder="Nhập lại mật khẩu"
              value={
                registerData.confirmPassword
              }
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  confirmPassword:
                    e.target.value,
                })
              }
              style={styles.input}
            />

            <button
              type="submit"
              style={styles.button}
              disabled={loading}
            >
              {loading
                ? "Đang tạo..."
                : "Register Me"}
            </button>
          </form>
        )}

        {/* MESSAGE */}
        {message && (
          <div style={styles.message}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    minHeight: "100vh",
    overflowY: "auto",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 0",
    background:
      "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
  },

  glow1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background:
      "radial-gradient(circle, rgba(59,130,246,0.35), transparent 70%)",
    top: "-100px",
    left: "-100px",
    filter: "blur(60px)",
  },

  glow2: {
    position: "absolute",
    width: "450px",
    height: "450px",
    background:
      "radial-gradient(circle, rgba(168,85,247,0.25), transparent 70%)",
    bottom: "-120px",
    right: "-100px",
    filter: "blur(60px)",
  },

  card: {
    position: "relative",
    zIndex: 2,
    width: "430px",
    padding: "40px",
    borderRadius: "28px",
    background:
      "rgba(255,255,255,0.08)",
    backdropFilter: "blur(18px)",
    border:
      "1px solid rgba(255,255,255,0.1)",
    boxShadow:
      "0 20px 60px rgba(0,0,0,0.45)",
  },

  logo: {
    textAlign: "center",
    color: "white",
    fontSize: "36px",
    fontWeight: "800",
    marginBottom: "10px",
  },

  subtitle: {
    textAlign: "center",
    color: "#cbd5e1",
    marginBottom: "28px",
  },

  tabBox: {
    display: "flex",
    background:
      "rgba(255,255,255,0.05)",
    borderRadius: "14px",
    overflow: "hidden",
    marginBottom: "25px",
  },

  tabBtn: {
    flex: 1,
    padding: "13px",
    border: "none",
    color: "white",
    fontWeight: "700",
    cursor: "pointer",
  },

  input: {
    width: "100%",
    padding: "15px",
    marginBottom: "16px",
    borderRadius: "14px",
    border:
      "1px solid rgba(255,255,255,0.08)",
    outline: "none",
    background:
      "rgba(255,255,255,0.08)",
    color: "white",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "15px",
    borderRadius: "14px",
    border: "none",
    background:
      "linear-gradient(135deg,#2563eb,#3b82f6)",
    color: "white",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "5px",
  },

  message: {
    marginTop: "20px",
    textAlign: "center",
    color: "white",
    fontSize: "14px",
  },
};