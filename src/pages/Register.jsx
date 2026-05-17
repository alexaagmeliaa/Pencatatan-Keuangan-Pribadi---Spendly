import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import logo from "../assets/logo.png";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [agree, setAgree] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const styles = {
    page: {
      minHeight: "100vh",
      background:
        "radial-gradient(circle at 12% 78%, rgba(109,40,217,0.55), transparent 22%), radial-gradient(circle at 88% 20%, rgba(236,72,153,0.28), transparent 22%), #020617",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "32px 18px",
      fontFamily: "Inter, Arial, sans-serif",
      boxSizing: "border-box",
      position: "relative",
      overflow: "hidden",
    },

    dots: {
      position: "absolute",
      inset: 0,
      backgroundImage:
        "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
      backgroundSize: "42px 42px",
      opacity: 0.22,
    },

    glow: {
      position: "absolute",
      width: "520px",
      height: "520px",
      borderRadius: "999px",
      background:
        "radial-gradient(circle, rgba(168,85,247,0.35), transparent 70%)",
      filter: "blur(20px)",
      bottom: "-220px",
      left: "-160px",
    },

    card: {
      width: "100%",
      maxWidth: "540px",
      background: "rgba(8,13,31,0.88)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "30px",
      padding: "40px",
      boxShadow: "0 30px 90px rgba(0,0,0,0.45)",
      backdropFilter: "blur(18px)",
      position: "relative",
      zIndex: 2,
      boxSizing: "border-box",
    },

    logoWrap: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      marginBottom: "34px",
    },

    logoBox: {
      width: "70px",
      height: "70px",
      borderRadius: "22px",
      background: "linear-gradient(135deg, #fb923c, #ec4899)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      boxShadow: "0 18px 36px rgba(236,72,153,0.25)",
    },

    logoImg: {
      width: "54px",
      height: "54px",
      objectFit: "contain",
    },

    brandTitle: {
      color: "#ffffff",
      fontSize: "38px",
      fontWeight: 900,
      margin: 0,
      letterSpacing: "0.5px",
    },

    brandSub: {
      color: "#cbd5e1",
      fontSize: "11px",
      fontWeight: 700,
      letterSpacing: "2.7px",
      marginTop: "2px",
    },

    title: {
      color: "#ffffff",
      fontSize: "32px",
      lineHeight: "40px",
      fontWeight: 900,
      margin: "0 0 12px",
    },

    subtitle: {
      color: "#94a3b8",
      fontSize: "16px",
      lineHeight: "28px",
      margin: "0 0 28px",
    },

    alert: {
      background: "rgba(239,68,68,0.12)",
      border: "1px solid rgba(239,68,68,0.36)",
      color: "#fca5a5",
      padding: "14px 16px",
      borderRadius: "14px",
      marginBottom: "20px",
      fontSize: "14px",
      fontWeight: 700,
    },

    label: {
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 800,
      display: "block",
      marginBottom: "10px",
    },

    inputWrap: {
      position: "relative",
      marginBottom: "20px",
    },

    icon: {
      position: "absolute",
      left: "18px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#94a3b8",
      fontSize: "18px",
      pointerEvents: "none",
    },

    input: {
      width: "100%",
      height: "56px",
      borderRadius: "15px",
      border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(15,23,42,0.88)",
      color: "#ffffff",
      padding: "0 18px 0 54px",
      outline: "none",
      fontSize: "15px",
      boxSizing: "border-box",
    },

    agreement: {
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      color: "#cbd5e1",
      fontSize: "14px",
      lineHeight: "24px",
      marginBottom: "26px",
      marginTop: "4px",
    },

    checkbox: {
      width: "18px",
      height: "18px",
      accentColor: "#ec4899",
      marginTop: "3px",
      cursor: "pointer",
      flexShrink: 0,
    },

    link: {
      color: "#ec4899",
      textDecoration: "none",
      fontWeight: 800,
      fontSize: "14px",
    },

    button: {
      width: "100%",
      height: "60px",
      border: "none",
      borderRadius: "15px",
      background: "linear-gradient(90deg, #ec4899, #7c3aed)",
      color: "#ffffff",
      fontWeight: 900,
      fontSize: "18px",
      cursor: loading ? "not-allowed" : "pointer",
      opacity: loading ? 0.75 : 1,
      boxShadow: "0 18px 36px rgba(124,58,237,0.35)",
    },

    divider: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      color: "#64748b",
      fontSize: "14px",
      margin: "30px 0 22px",
    },

    line: {
      height: "1px",
      flex: 1,
      background: "rgba(255,255,255,0.1)",
    },

    google: {
      width: "100%",
      height: "58px",
      borderRadius: "15px",
      border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(15,23,42,0.55)",
      color: "#ffffff",
      fontWeight: 800,
      fontSize: "16px",
      cursor: "pointer",
    },

    footer: {
      marginTop: "28px",
      color: "#94a3b8",
      textAlign: "center",
      fontSize: "15px",
      fontWeight: 600,
    },
  };

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!agree) {
      setError("Kamu harus menyetujui syarat & ketentuan.");
      return;
    }

    if (form.password !== form.password_confirmation) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }

    setLoading(true);

try {
  const response = await API.post("/register", form);

  if (response.data?.success === false) {
    setError(response.data?.message || "Gagal mendaftar.");
    setLoading(false);
    return;
  }

  const token =
    response.data?.data?.token ||
    response.data?.token ||
    response.data?.access_token;

  if (token) {
    localStorage.setItem("token", token);
  }

  const userData = response.data?.data?.user || response.data?.user;

  if (userData) {
    if (userData.name) localStorage.setItem("profile_name", userData.name);
    if (userData.email) localStorage.setItem("profile_email", userData.email);
    if (userData.avatar_url) {
      localStorage.setItem("profile_photo", userData.avatar_url);
    }
  }

  window.dispatchEvent(new Event("profileUpdated"));
  navigate("/");
} catch (err) {
  console.log("REGISTER ERROR:", err);

  if (err.response) {
    console.log("STATUS:", err.response.status);
    console.log("DATA:", err.response.data);

    setError(
      err.response.data?.message || "Gagal mendaftar. Cek kembali data kamu."
    );
  } else if (err.request) {
    console.log("REQUEST:", err.request);

    setError(
      "Backend tidak merespons. Pastikan php artisan serve sudah berjalan."
    );
  } else {
    console.log("MESSAGE:", err.message);

    setError("Terjadi kesalahan: " + err.message);
  }
} finally {
  setLoading(false);
}

  };

  return (
    <div style={styles.page}>
      <div style={styles.dots} />
      <div style={styles.glow} />

      <div style={styles.card}>
        <div style={styles.logoWrap}>
          <div style={styles.logoBox}>
            <img src={logo} alt="Spendly" style={styles.logoImg} />
          </div>

          <div>
            <h1 style={styles.brandTitle}>SPENDLY</h1>
            <div style={styles.brandSub}>DAILY EXPENSE TRACKER</div>
          </div>
        </div>

        <h2 style={styles.title}>Buat Akun Baru ✨</h2>

        <p style={styles.subtitle}>
          Daftar ke Spendly dan mulai kelola keuanganmu dengan lebih rapi.
        </p>

        {error && <div style={styles.alert}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Nama Lengkap</label>
          <div style={styles.inputWrap}>
            <span style={styles.icon}>👤</span>
            <input
              type="text"
              name="name"
              placeholder="Masukkan nama lengkap kamu"
              value={form.name}
              onChange={handleChange}
              required
              autoFocus
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Email</label>
          <div style={styles.inputWrap}>
            <span style={styles.icon}>✉</span>
            <input
              type="email"
              name="email"
              placeholder="Masukkan email kamu"
              value={form.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Password</label>
          <div style={styles.inputWrap}>
            <span style={styles.icon}>🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Buat password kamu"
              value={form.password}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Konfirmasi Password</label>
          <div style={styles.inputWrap}>
            <span style={styles.icon}>🔐</span>
            <input
              type="password"
              name="password_confirmation"
              placeholder="Ulangi password kamu"
              value={form.password_confirmation}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.agreement}>
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              style={styles.checkbox}
            />

            <div>
              Saya setuju dengan{" "}
              <a href="#" style={styles.link}>
                Syarat & Ketentuan
              </a>{" "}
              dan{" "}
              <a href="#" style={styles.link}>
                Kebijakan Privasi
              </a>
            </div>
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Mendaftarkan..." : "Daftar Sekarang"}
          </button>
        </form>

        <div style={styles.divider}>
          <span style={styles.line} />
          <span>atau daftar dengan</span>
          <span style={styles.line} />
        </div>

        <button type="button" style={styles.google}>
          G&nbsp;&nbsp; Daftar dengan Google
        </button>

        <div style={styles.footer}>
          Sudah punya akun?{" "}
          <Link to="/login" style={styles.link}>
            Masuk
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;