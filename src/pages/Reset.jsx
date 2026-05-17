import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Reset() {
  const [email, setEmail] = useState("");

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
      maxWidth: "520px",
      background: "rgba(8,13,31,0.88)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "30px",
      padding: "42px",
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
      marginBottom: "38px",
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
      fontSize: "33px",
      lineHeight: "42px",
      fontWeight: 900,
      margin: "0 0 12px",
    },

    subtitle: {
      color: "#94a3b8",
      fontSize: "16px",
      lineHeight: "28px",
      margin: "0 0 30px",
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
      marginBottom: "26px",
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
      height: "58px",
      borderRadius: "15px",
      border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(15,23,42,0.88)",
      color: "#ffffff",
      padding: "0 18px 0 54px",
      outline: "none",
      fontSize: "15px",
      boxSizing: "border-box",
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
      cursor: "pointer",
      boxShadow: "0 18px 36px rgba(124,58,237,0.35)",
    },

    footer: {
      marginTop: "30px",
      color: "#94a3b8",
      textAlign: "center",
      fontSize: "15px",
      fontWeight: 600,
    },

    link: {
      color: "#ec4899",
      textDecoration: "none",
      fontWeight: 800,
      fontSize: "14px",
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("OTP reset password akan dikirim ke email.");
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

        <h2 style={styles.title}>Lupa Password? 🔐</h2>

        <p style={styles.subtitle}>
          Masukkan email akun Spendly kamu. Kami akan mengirim kode OTP untuk reset password.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>

          <div style={styles.inputWrap}>
            <span style={styles.icon}>✉</span>

            <input
              type="email"
              placeholder="Masukkan email kamu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>
            Kirim OTP Reset Password
          </button>
        </form>

        <div style={styles.footer}>
          Sudah ingat password?{" "}
          <Link to="/login" style={styles.link}>
            Kembali Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Reset;