import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import {
  HiHome,
  HiOutlineHome,
  HiOutlineChartPie,
  HiChartPie,
  HiOutlineSquares2X2,
  HiSquares2X2,
  HiOutlineClock,
  HiClock,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";

function Sidebar({ activeMenu, setActiveMenu }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuItems = [
    {
      key: "home",
      label: "Home",
      path: "/",
      icon: <HiOutlineHome />,
      activeIcon: <HiHome />,
      accent: "#f72d73",
      soft: "#ffe4ef",
      shadow: "rgba(247, 45, 115, 0.22)",
    },
    {
      key: "analisis",
      label: "Analisis",
      path: "/analisis",
      icon: <HiOutlineChartPie />,
      activeIcon: <HiChartPie />,
      accent: "#6c5ce7",
      soft: "#eeeaff",
      shadow: "rgba(108, 92, 231, 0.22)",
    },
    {
      key: "lainnya",
      label: "Lainnya",
      path: "/lainnya",
      icon: <HiOutlineSquares2X2 />,
      activeIcon: <HiSquares2X2 />,
      accent: "#22b693",
      soft: "#e4fbf5",
      shadow: "rgba(34, 182, 147, 0.22)",
    },
    {
      key: "riwayat",
      label: "Riwayat",
      path: "/riwayat",
      icon: <HiOutlineClock />,
      activeIcon: <HiClock />,
      accent: "#f2b534",
      soft: "#fff3dc",
      shadow: "rgba(242, 181, 52, 0.24)",
    },
  ];

  const handleMenuClick = (item) => {
    if (setActiveMenu) setActiveMenu(item.key);
    navigate(item.path);
  };

  const styles = {
    sidebar: {
      width: "250px",
      height: "100vh",
      backgroundColor: "#f7f8fc",
      borderRight: "1px solid #e5e7eb",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    logoArea: {
      padding: "28px 14px 22px",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      justifyContent: "center",
    },
    logo: {
      width: "220px",
    },
    menuArea: {
      padding: "22px 18px",
    },
    menuButton: (active, item) => ({
      width: "100%",
      border: "none",
      background: active ? "#ffffff" : "transparent",
      borderRadius: "18px",
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "14px 16px",
      marginBottom: "10px",
      cursor: "pointer",
      boxShadow: active ? `0 10px 26px ${item.shadow}` : "none",
      color: active ? item.accent : "#434c5e",
    }),
    menuIconWrap: (active, item) => ({
      width: "42px",
      height: "42px",
      borderRadius: "13px",
      background: active ? item.accent : item.soft,
      color: active ? "#ffffff" : item.accent,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
    }),
    menuText: (active, item) => ({
      fontSize: "18px",
      fontWeight: 800,
      color: active ? item.accent : "#1f2b3d",
    }),
    logoutArea: {
      borderTop: "1px solid #e5e7eb",
      padding: "18px",
    },
    logoutButton: {
      width: "100%",
      border: "none",
      backgroundColor: "transparent",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "10px 12px",
      cursor: "pointer",
    },
    logoutCircle: {
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      backgroundColor: "#f72d73",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
    },
    logoutText: {
      color: "#2f2b7b",
      fontSize: "17px",
      fontWeight: 800,
    },
  };

  return (
    <aside style={styles.sidebar}>
      <div>
        <div style={styles.logoArea}>
          <img src={logo} alt="Spendly Logo" style={styles.logo} />
        </div>

        <div style={styles.menuArea}>
          {menuItems.map((item) => {
            const isActive = activeMenu === item.key;

            return (
              <button
                key={item.key}
                type="button"
                style={styles.menuButton(isActive, item)}
                onClick={() => handleMenuClick(item)}
              >
                <div style={styles.menuIconWrap(isActive, item)}>
                  {isActive ? item.activeIcon : item.icon}
                </div>

                <span style={styles.menuText(isActive, item)}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={styles.logoutArea}>
        <button type="button" style={styles.logoutButton} onClick={handleLogout}>
          <div style={styles.logoutCircle}>
            <HiOutlineArrowRightOnRectangle />
          </div>

          <span style={styles.logoutText}>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;