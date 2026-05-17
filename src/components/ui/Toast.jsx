import { HiCheckCircle, HiXCircle } from "react-icons/hi2";

function Toast({ message, type }) {
  if (!message) return null;

  const isSuccess = type === "success";

  const styles = {
    container: {
      position: "fixed",
      top: "80px",            // ⬅️ ini biar ga ketabrak topbar
      right: "24px",
      zIndex: 999999,         // ⬅️ ini biar di paling depan
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "14px 18px",
      borderRadius: "16px",
      fontWeight: 800,
      boxShadow: "0 14px 32px rgba(31,43,61,0.18)",
      backgroundColor: isSuccess ? "#dff8ed" : "#ffe4e6",
      color: isSuccess ? "#16a34a" : "#dc2626",
      border: isSuccess
        ? "1px solid #b7f0d1"
        : "1px solid #fecaca",
      transition: "all 0.3s ease",
    },
    icon: {
      fontSize: "20px",
    },
  };

  return (
    <div style={styles.container}>
      <span style={styles.icon}>
        {isSuccess ? <HiCheckCircle /> : <HiXCircle />}
      </span>
      {message}
    </div>
  );
}

export default Toast;