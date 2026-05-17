function LoadingScreen({ text = "Loading..." }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.spinner}></div>

        <div style={styles.text}>{text}</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f7f7f7",
  },

  card: {
    width: "220px",
    height: "180px",
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
    boxShadow: "0 18px 45px rgba(31, 43, 61, 0.12)",
    border: "1px solid #ececf4",
  },

  spinner: {
    width: "42px",
    height: "42px",
    border: "4px solid #f1e8ff",
    borderTop: "4px solid #7b5ce6",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },

  text: {
    fontSize: "15px",
    fontWeight: 800,
    color: "#5f6678",
  },
};

export default LoadingScreen;