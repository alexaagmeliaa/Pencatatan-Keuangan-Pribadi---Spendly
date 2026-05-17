import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/api";
import {
  HiOutlineBell,
  HiOutlinePlus,
  HiOutlineUser,
  HiOutlineChevronDown,
  HiOutlineRocketLaunch,
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
  HiOutlineGift,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const getProfileData = () => ({
  name: localStorage.getItem("profile_name") || "alexaaa",
  email: localStorage.getItem("profile_email") || "",
  avatar_url: localStorage.getItem("profile_photo") || "",
});

function Topbar({
  onOpenTransactionModal,
  savingTargets = [],
  todayTransactions = [],
  financialSchedules = [],
}) {
  const navigate = useNavigate();

  const [user, setUser] = useState(getProfileData());
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [settingsVersion, setSettingsVersion] = useState(0);

  const [readIds, setReadIds] = useState(() => {
    try {
      const saved = localStorage.getItem("spendly_read_notifications");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [clearedIds, setClearedIds] = useState(() => {
    try {
      const saved = localStorage.getItem("spendly_cleared_notifications");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/profile");
      const userData = res.data.data || res.data;

      if (userData) {
        if (userData.name) localStorage.setItem("profile_name", userData.name);
        if (userData.email) localStorage.setItem("profile_email", userData.email);
        if (userData.avatar_url) {
          localStorage.setItem("profile_photo", userData.avatar_url);
        }

        setUser(getProfileData());
      }
    } catch (err) {
      console.log("TOPBAR FETCH PROFILE ERROR:", err);
    }
  };

  useEffect(() => {
    fetchProfile();

    const updateUser = () => setUser(getProfileData());

    window.addEventListener("profileUpdated", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("profileUpdated", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  useEffect(() => {
    const handleSettingsUpdate = () => {
      setSettingsVersion((prev) => prev + 1);
    };

    window.addEventListener("spendly-settings-updated", handleSettingsUpdate);

    return () => {
      window.removeEventListener("spendly-settings-updated", handleSettingsUpdate);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("spendly_read_notifications", JSON.stringify(readIds));
  }, [readIds]);

  useEffect(() => {
    localStorage.setItem(
      "spendly_cleared_notifications",
      JSON.stringify(clearedIds)
    );
  }, [clearedIds]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const getInitial = (name = "") => {
    return String(name).trim().charAt(0).toUpperCase() || "U";
  };

  const allNotifications = useMemo(() => {
    const items = [];

    if (savingTargets.length === 0) {
      items.push({
        id: "create-saving-target",
        title: "Belum punya target tabungan",
        message: "Buat target tabungan pertamamu supaya keuanganmu lebih terarah.",
        time: "Hari ini",
        icon: HiOutlineRocketLaunch,
        bg: "#e8fbf3",
        color: "#1ec7a6",
        route: "/target-tabungan",
      });
    }

    if (todayTransactions.length === 0) {
      items.push({
        id: "transaction-reminder",
        title: "Belum catat transaksi hari ini",
        message: "Catat pemasukan atau pengeluaranmu hari ini.",
        time: "Hari ini",
        icon: HiOutlineBookOpen,
        bg: "#f1ecff",
        color: "#7b5cff",
        route: "/dashboard",
      });
    }

    financialSchedules.forEach((schedule) => {
      const today = new Date();
      const scheduleDate = new Date(schedule.date);

      if (Number.isNaN(scheduleDate.getTime())) return;

      const diffDays = Math.ceil(
        (scheduleDate - today) / (1000 * 60 * 60 * 24)
      );

      if (diffDays >= 0 && diffDays <= 3) {
        const isIncome =
          schedule.type === "income" || schedule.type === "pemasukan";

        items.push({
          id: `schedule-${schedule.id}`,
          title: isIncome
            ? "Gajian sebentar lagi!"
            : "Jadwal bayar sebentar lagi!",
          message: `${schedule.title} ${
            diffDays === 0 ? "hari ini" : `dalam ${diffDays} hari lagi`
          }.`,
          time: diffDays === 0 ? "Hari ini" : `${diffDays} hari lagi`,
          icon: isIncome ? HiOutlineGift : HiOutlineCalendarDays,
          bg: isIncome ? "#fff6d8" : "#ffe9f1",
          color: isIncome ? "#f2b705" : "#f42f75",
          route: "/jadwal-keuangan",
        });
      }
    });

    return items;
  }, [savingTargets, todayTransactions, financialSchedules, settingsVersion]);

  const notifications = useMemo(() => {
    return allNotifications.filter((item) => !clearedIds.includes(item.id));
  }, [allNotifications, clearedIds]);

  const unreadCount = notifications.filter(
    (item) => !readIds.includes(item.id)
  ).length;

  const markNotificationRead = (id) => {
    setReadIds((prev) => [...new Set([...prev, id])]);
  };

  const markAllAsRead = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const allIds = notifications.map((item) => item.id);
    setReadIds((prev) => [...new Set([...prev, ...allIds])]);
  };

  const clearNotifications = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const idsToClear = notifications.map((item) => item.id);

    setClearedIds((prev) => [...new Set([...prev, ...idsToClear])]);
    setReadIds((prev) => [...new Set([...prev, ...idsToClear])]);
    setNotificationOpen(false);
  };

  const styles = {
    topbar: {
      height: "60px",
      backgroundColor: "#ffffff",
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: "12px",
      padding: "0 24px",
      position: "sticky",
      top: 0,
      zIndex: 99999,
      borderBottom: "1px solid #f0f2f8",
    },
    iconButton: (bg, color) => ({
      width: "40px",
      height: "40px",
      borderRadius: "11px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      cursor: "pointer",
      border: "none",
      flexShrink: 0,
      position: "relative",
    }),
    notificationWrapper: {
      position: "relative",
      zIndex: 10000,
    },
    badge: {
      position: "absolute",
      top: "7px",
      right: "7px",
      width: "9px",
      height: "9px",
      borderRadius: "50%",
      backgroundColor: "#f42f75",
      border: "2px solid #ffffff",
    },
    notificationDropdown: {
      position: "absolute",
      top: "calc(100% + 12px)",
      right: 0,
      width: "430px",
      maxWidth: "calc(100vw - 32px)",
      backgroundColor: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "20px",
      boxShadow: "0 18px 50px rgba(40,40,80,0.16)",
      zIndex: 10001,
      overflow: "hidden",
    },
    notificationHeader: {
      padding: "18px 20px",
      borderBottom: "1px solid #e5e7eb",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "12px",
    },
    notificationTitle: {
      margin: 0,
      fontSize: "20px",
      fontWeight: 800,
      color: "#1a1d2e",
    },
    readAllBtn: {
      border: "none",
      background: "transparent",
      color: "#7b5cff",
      fontSize: "13px",
      fontWeight: 700,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "5px",
      whiteSpace: "nowrap",
    },
    notificationBody: {
      maxHeight: "390px",
      overflowY: "auto",
    },
    notificationItem: {
      width: "100%",
      border: "none",
      backgroundColor: "transparent",
      display: "flex",
      alignItems: "flex-start",
      gap: "14px",
      padding: "16px 20px",
      cursor: "pointer",
      borderBottom: "1px solid #e5e7eb",
      textAlign: "left",
    },
    notificationIconBox: (bg) => ({
      width: "54px",
      height: "54px",
      borderRadius: "16px",
      backgroundColor: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }),
    notificationContent: {
      flex: 1,
      minWidth: 0,
    },
    notificationTop: {
      display: "flex",
      justifyContent: "space-between",
      gap: "10px",
      marginBottom: "5px",
    },
    notificationName: {
      fontSize: "14px",
      fontWeight: 800,
      color: "#1a1d2e",
      margin: 0,
    },
    notificationTime: {
      fontSize: "12px",
      color: "#5f6678",
      whiteSpace: "nowrap",
    },
    notificationMessage: {
      fontSize: "13px",
      color: "#5f6678",
      lineHeight: 1.45,
      margin: 0,
    },
    unreadDot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "#f42f75",
      marginTop: "7px",
      flexShrink: 0,
    },
    emptyNotif: {
      padding: "34px 24px",
      textAlign: "center",
      color: "#5f6678",
    },
    seeAllBtn: {
      width: "calc(100% - 32px)",
      margin: "14px 16px 16px",
      border: "none",
      borderRadius: "14px",
      padding: "13px 16px",
      backgroundColor: "#f1ecff",
      color: "#7b5cff",
      fontWeight: 800,
      cursor: "pointer",
    },
    profileWrapper: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
      padding: "4px 8px",
      borderRadius: "12px",
      zIndex: 9999,
    },
    profileAvatar: {
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      backgroundColor: "#6c7ae0",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: "14px",
      overflow: "hidden",
      flexShrink: 0,
      border: "2px solid #6c7ae0",
    },
    profileImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    profileName: {
      fontSize: "14px",
      fontWeight: 600,
      color: "#111827",
      maxWidth: "120px",
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
    },
    chevron: {
      color: "#5f6678",
      fontSize: "14px",
      transition: "transform 0.2s",
      transform: profileOpen ? "rotate(180deg)" : "rotate(0deg)",
    },
    dropdown: {
      position: "absolute",
      top: "calc(100% + 8px)",
      right: 0,
      backgroundColor: "#ffffff",
      border: "1px solid #e5e7eb",
      borderRadius: "14px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      minWidth: "190px",
      zIndex: 10002,
      overflow: "hidden",
    },
    dropHeader: {
      padding: "12px 14px",
      borderBottom: "1px solid #e5e7eb",
    },
    dropName: {
      fontSize: "13px",
      fontWeight: 600,
      color: "#172033",
      marginBottom: "2px",
    },
    dropEmail: {
      fontSize: "12px",
      color: "#64748b",
    },
    dropBody: {
      padding: "6px 8px 8px",
    },
    dropItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "9px 10px",
      borderRadius: "10px",
      fontSize: "14px",
      color: "#1f2937",
      cursor: "pointer",
      border: "none",
      backgroundColor: "transparent",
      width: "100%",
      textAlign: "left",
    },
  };

  return (
    <>
      <style>{`
        .drop-item:hover,
        .notification-item:hover {
          background: #f7f8fc !important;
        }
      `}</style>

      <div style={styles.topbar}>

        <button
          type="button"
          style={styles.iconButton("#f0f4ff", "#6577db")}
          onClick={onOpenTransactionModal}
          title="Tambah transaksi"
        >
          <HiOutlinePlus />
        </button>

        <div ref={notificationRef} style={styles.notificationWrapper}>
          <button
            type="button"
            style={styles.iconButton("#dff4f8", "#4db5cf")}
            title="Notifikasi"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setNotificationOpen((open) => !open);
              setProfileOpen(false);
            }}
          >
            <HiOutlineBell />
            {unreadCount > 0 && <span style={styles.badge} />}
          </button>

          {notificationOpen && (
            <div style={styles.notificationDropdown}>
              <div style={styles.notificationHeader}>
                <h2 style={styles.notificationTitle}>Notifikasi</h2>

                {notifications.length > 0 && (
                  <button
                    type="button"
                    style={styles.readAllBtn}
                    onClick={markAllAsRead}
                  >
                    <HiOutlineCheckCircle size={16} />
                    Tandai dibaca
                  </button>
                )}
              </div>

              <div style={styles.notificationBody}>
                {notifications.length > 0 ? (
                  notifications.slice(0, 6).map((item) => {
                    const Icon = item.icon;
                    const isUnread = !readIds.includes(item.id);

                    return (
                      <button
                        type="button"
                        key={item.id}
                        className="notification-item"
                        style={styles.notificationItem}
                        onClick={() => {
                          markNotificationRead(item.id);
                          setNotificationOpen(false);
                          navigate(item.route);
                        }}
                      >
                        <div style={styles.notificationIconBox(item.bg)}>
                          <Icon size={28} color={item.color} />
                        </div>

                        <div style={styles.notificationContent}>
                          <div style={styles.notificationTop}>
                            <h3 style={styles.notificationName}>
                              {item.title}
                            </h3>
                            <span style={styles.notificationTime}>
                              {item.time}
                            </span>
                          </div>

                          <p style={styles.notificationMessage}>
                            {item.message}
                          </p>
                        </div>

                        {isUnread && <span style={styles.unreadDot} />}
                      </button>
                    );
                  })
                ) : (
                  <div style={styles.emptyNotif}>
                    <HiOutlineBell size={32} color="#4db5cf" />
                    <p style={{ margin: "10px 0 0", fontWeight: 700 }}>
                      Belum ada notifikasi
                    </p>
                    <p style={{ margin: "4px 0 0", fontSize: "13px" }}>
                      Semua pengingat penting akan muncul di sini.
                    </p>
                  </div>
                )}
              </div>

              {notifications.length > 0 && (
                <button
                  type="button"
                  style={styles.seeAllBtn}
                  onClick={clearNotifications}
                >
                  Bersihkan notifikasi
                </button>
              )}
            </div>
          )}
        </div>

        <div
          ref={profileRef}
          style={styles.profileWrapper}
          onClick={() => {
            setProfileOpen((open) => !open);
            setNotificationOpen(false);
          }}
        >
          <div style={styles.profileAvatar}>
            {user.avatar_url ? (
              <img
                src={user.avatar_url}
                alt="avatar"
                style={styles.profileImg}
              />
            ) : (
              getInitial(user.name)
            )}
          </div>

          <span style={styles.profileName}>{user.name}</span>

          <span style={styles.chevron}>
            <HiOutlineChevronDown size={14} />
          </span>

          {profileOpen && (
            <div style={styles.dropdown}>
              <div style={styles.dropHeader}>
                <div style={styles.dropName}>{user.name}</div>
                <div style={styles.dropEmail}>{user.email}</div>
              </div>

              <div style={styles.dropBody}>
                <button
                  type="button"
                  className="drop-item"
                  style={styles.dropItem}
                  onClick={(e) => {
                    e.stopPropagation();
                    setProfileOpen(false);
                    navigate("/profile");
                  }}
                >
                  <HiOutlineUser size={18} />
                  Profil Saya
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Topbar;