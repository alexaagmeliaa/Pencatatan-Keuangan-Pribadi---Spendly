import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CropPhotoModal from "../components/ui/CropPhotoModal";
import bg from "../assets/background1.png";
import LoadingScreen from "../components/ui/LoadingScreen";
import API from "../api/api";
import {
  HiOutlineArrowLeft,
  HiOutlineUser,
  HiOutlineLockClosed,
  HiOutlineCalendarDays,
  HiOutlinePhone,
  HiOutlineCamera,
  HiOutlineComputerDesktop,
  HiOutlineShieldCheck,
  HiCheck,
  HiXMark,
} from "react-icons/hi2";

function Profile() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profil");
  const [toast, setToast] = useState({ message: "", type: "" });
  const [settingsVersion, setSettingsVersion] = useState(0);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState(localStorage.getItem("profile_name") || "User");
  const [email, setEmail] = useState(localStorage.getItem("profile_email") || "");
  const [phone, setPhone] = useState(localStorage.getItem("profile_phone") || "+62");
  const [birthDate, setBirthDate] = useState(localStorage.getItem("profile_birth") || "");
  const [previewPhoto, setPreviewPhoto] = useState(localStorage.getItem("profile_photo") || "");
  const [avatarFile, setAvatarFile] = useState(null);

  const [showCrop, setShowCrop] = useState(false);
  const [tempImage, setTempImage] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await API.get("/profile");

        const userData = res.data.data || res.data;

        setName(userData.name || "User");
        setEmail(userData.email || "");
        setPhone(userData.phone || localStorage.getItem("profile_phone") || "+62");
        setBirthDate(userData.birth_date || localStorage.getItem("profile_birth") || "");

        setLoading(false);

        const avatarUrl = userData.avatar_url || userData.avatar || "";

        if (avatarUrl) {
          setPreviewPhoto(avatarUrl);
          localStorage.setItem("profile_photo", avatarUrl);
        } else {
          setPreviewPhoto("");
          localStorage.removeItem("profile_photo");
        }

        localStorage.setItem("profile_name", userData.name || "User");
        localStorage.setItem("profile_email", userData.email || "");
        localStorage.setItem("profile_phone", userData.phone || localStorage.getItem("profile_phone") || "+62");
        localStorage.setItem("profile_birth", userData.birth_date || localStorage.getItem("profile_birth") || "");
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchProfile();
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

  settingsVersion;

  const showToast = (message, type = "success") => {
    setToast({ message, type });

    setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 2500);
  };

  const initials = name
    ? name
        .split(" ")
        .map((item) => item[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast(("File harus berupa gambar."), "error");
      e.target.value = "";
      return;
    }

    setTempImage(URL.createObjectURL(file));
    setShowCrop(true);
    e.target.value = "";
  };

  const handleCropDone = (file) => {
  const avatar = new File(
    [file],
    `avatar-${Date.now()}.png`,
    {
      type: "image/png",
    }
  );

  const reader = new FileReader();

  reader.onloadend = () => {
    setPreviewPhoto(reader.result);
    setAvatarFile(avatar);
    setShowCrop(false);
    setTempImage(null);
  };

  reader.readAsDataURL(avatar);
};

  const handleRemovePhoto = () => {
    setPreviewPhoto("");
    setAvatarFile(null);
    localStorage.removeItem("profile_photo");
    window.dispatchEvent(new Event("profileUpdated"));
    showToast(("Foto profil berhasil dihapus."), "success");
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("phone", phone || "");
      formData.append("birth_date", birthDate || "");

      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      const res = await API.post("/profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const userData = res.data.data || res.data;

      const avatarUrl = userData.avatar_url || userData.avatar || previewPhoto || "";

      localStorage.setItem("profile_name", userData.name || name || "User");
      localStorage.setItem("profile_email", userData.email || email || "");
      localStorage.setItem("profile_phone", userData.phone || phone || "");
      localStorage.setItem("profile_birth", userData.birth_date || birthDate || "");

      if (avatarUrl) {
        localStorage.setItem("profile_photo", avatarUrl);
        setPreviewPhoto(avatarUrl);
      } else {
        localStorage.removeItem("profile_photo");
        setPreviewPhoto("");
      }

      setName(userData.name || name || "User");
      setEmail(userData.email || email || "");
      setPhone(userData.phone || phone || "");
      setBirthDate(userData.birth_date || birthDate || "");
      setAvatarFile(null);

      window.dispatchEvent(new Event("profileUpdated"));

      showToast(("Profil berhasil disimpan."), "success");
    } catch (err) {
      console.log(err);
      showToast(("Profil gagal disimpan."), "error");
    }
  };

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) {
      showToast(("Password baru dan konfirmasi wajib diisi."), "error");
      return;
    }

    if (newPassword.length < 8) {
      showToast(("Password minimal 8 karakter."), "error");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast(("Konfirmasi password tidak sama."), "error");
      return;
    }

    try {
      await API.post("/profile", {
        password: newPassword,
        password_confirmation: confirmPassword
      });

      setNewPassword("");
      setConfirmPassword("");
      showToast(("Password berhasil diperbarui."), "success");
    } catch (err) {
      console.log(err);
      showToast(err.response?.data?.message || ("Gagal memperbarui password."), "error");
    }
  };

  const handleLogout = async () => {
    try {
      await API.post("/logout");
    } catch (err) {
      console.log("Logout backend failed, clearing local state anyway.", err);
    }

    localStorage.removeItem("token");
    showToast(("Logout berhasil."), "success");

    setTimeout(() => {
      navigate("/login");
    }, 700);
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f7f8fc",
      fontFamily: "Arial, sans-serif",
      padding: "34px 48px",
      boxSizing: "border-box",
    },
    toast: (type) => ({
      position: "fixed",
      top: "24px",
      right: "24px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "14px 18px",
      borderRadius: "16px",
      fontWeight: 800,
      boxShadow: "0 14px 32px rgba(31,43,61,0.18)",
      zIndex: 99999,
      backgroundColor: type === "success" ? "#dff8ed" : "#ffe4e6",
      color: type === "success" ? "#16a34a" : "#dc2626",
      border: type === "success" ? "1px solid #b7f0d1" : "1px solid #fecaca",
    }),
    toastIcon: (type) => ({
      width: "24px",
      height: "24px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: type === "success" ? "#16a34a" : "#dc2626",
      color: "#ffffff",
      flexShrink: 0,
      fontSize: "16px",
    }),
    container: {
      maxWidth: "2000px",
      margin: "0 auto",
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      padding: "34px",
      boxShadow: "0 20px 50px rgba(31,43,61,0.08)",
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
      marginBottom: "28px",
    },
    backBtn: {
      width: "46px",
      height: "46px",
      borderRadius: "14px",
      border: "1px solid #e7e9f3",
      backgroundColor: "#ffffff",
      color: "#1f2b3d",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      cursor: "pointer",
    },
    title: {
      fontSize: "28px",
      fontWeight: 900,
      color: "#172033",
      marginBottom: "6px",
    },
    subtitle: {
      color: "#6f7485",
      fontSize: "15px",
      fontWeight: 600,
    },
    hero: {
      borderRadius: "20px",
      overflow: "hidden",
      border: "1px solid #edf0f7",
      marginBottom: "28px",
      backgroundColor: "#ffffff",
      boxShadow: "0 12px 30px rgba(31,43,61,0.05)",
    },
    banner: {
      height: "170px",
      backgroundImage: `url(${bg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    },
    heroInfo: {
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr 1fr 1fr",
      alignItems: "center",
      gap: "26px",
      padding: "32px",
    },
    profileMain: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
    },
    avatarWrap: {
      position: "relative",
      flexShrink: 0,
    },
    avatar: {
      width: "104px",
      height: "104px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #6c5ce7, #7b5ce6)",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "44px",
      fontWeight: 900,
      boxShadow: "0 12px 28px rgba(108,92,231,0.28)",
      overflow: "hidden",
    },
    avatarImg: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    cameraBtn: {
      position: "absolute",
      right: "-2px",
      bottom: "4px",
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      border: "3px solid #ffffff",
      backgroundColor: "#f4f1ff",
      color: "#2f2b7b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      cursor: "pointer",
    },
    removeBtn: {
      position: "absolute",
      bottom: "-18px",
      left: "50%",
      transform: "translateX(-50%)",
      fontSize: "12px",
      padding: "5px 12px",
      borderRadius: "999px",
      border: "none",
      backgroundColor: "#f72d73",
      color: "#ffffff",
      fontWeight: 800,
      cursor: "pointer",
      boxShadow: "0 8px 16px rgba(247,45,115,0.2)",
    },
    heroName: {
      fontSize: "26px",
      fontWeight: 900,
      color: "#172033",
      marginBottom: "6px",
    },
    heroEmail: {
      fontSize: "15px",
      color: "#5f6678",
      fontWeight: 600,
      marginBottom: "12px",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "9px 14px",
      borderRadius: "999px",
      backgroundColor: "#f4f1ff",
      color: "#5f4de6",
      fontWeight: 800,
      fontSize: "13px",
    },
    infoBox: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      paddingLeft: "26px",
      borderLeft: "1px solid #edf0f7",
      minHeight: "74px",
    },
    infoIcon: (bgColor, color) => ({
      width: "54px",
      height: "54px",
      borderRadius: "16px",
      backgroundColor: bgColor,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "25px",
      flexShrink: 0,
    }),
    infoLabel: {
      color: "#6f7485",
      fontSize: "14px",
      fontWeight: 700,
      marginBottom: "6px",
    },
    infoValue: {
      color: "#172033",
      fontSize: "15px",
      fontWeight: 900,
    },
    tabs: {
      display: "flex",
      gap: "36px",
      borderBottom: "1px solid #e7e9f3",
      marginBottom: "26px",
    },
    tab: (active) => ({
      border: "none",
      backgroundColor: "transparent",
      padding: "0 0 16px",
      color: active ? "#5f4de6" : "#5f6678",
      borderBottom: active ? "3px solid #5f4de6" : "3px solid transparent",
      fontSize: "15px",
      fontWeight: 900,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    }),
    contentGrid: {
      display: "grid",
      gridTemplateColumns: "1.6fr 1fr",
      gap: "24px",
    },
    card: {
      backgroundColor: "#ffffff",
      border: "1px solid #edf0f7",
      borderRadius: "20px",
      padding: "26px",
      boxShadow: "0 10px 24px rgba(31,43,61,0.04)",
    },
    cardTitle: {
      fontSize: "20px",
      fontWeight: 900,
      color: "#172033",
      marginBottom: "8px",
    },
    cardSub: {
      fontSize: "14px",
      color: "#6f7485",
      fontWeight: 600,
      marginBottom: "24px",
    },
    formGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "22px",
    },
    label: {
      display: "block",
      color: "#172033",
      fontSize: "14px",
      fontWeight: 800,
      marginBottom: "8px",
    },
    input: {
      width: "100%",
      height: "50px",
      borderRadius: "12px",
      border: "1px solid #dfe3ee",
      padding: "0 14px",
      boxSizing: "border-box",
      fontSize: "15px",
      color: "#172033",
      outline: "none",
      backgroundColor: "#ffffff",
    },
    hint: {
      color: "#6f7485",
      fontSize: "13px",
      marginTop: "8px",
      fontWeight: 600,
    },
    saveBtn: {
      marginTop: "26px",
      width: "280px",
      height: "52px",
      borderRadius: "14px",
      border: "none",
      background: "linear-gradient(135deg, #6c5ce7, #f72d73)",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: 900,
      cursor: "pointer",
      boxShadow: "0 12px 24px rgba(247,45,115,0.18)",
    },
    activityItem: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "18px",
      borderRadius: "16px",
      backgroundColor: "#fbfbfe",
      marginBottom: "14px",
    },
    activityText: {
      fontSize: "14px",
      color: "#6f7485",
      marginBottom: "6px",
      fontWeight: 700,
    },
    activityValue: {
      fontSize: "15px",
      color: "#172033",
      fontWeight: 900,
    },
    safeBadge: {
      display: "inline-flex",
      padding: "6px 14px",
      borderRadius: "999px",
      backgroundColor: "#dff8ed",
      color: "#20a774",
      fontSize: "13px",
      fontWeight: 900,
      marginLeft: "10px",
    },
    logoutBtn: {
      marginTop: "14px",
      width: "100%",
      height: "48px",
      borderRadius: "14px",
      border: "none",
      backgroundColor: "#ffeaf1",
      color: "#f72d73",
      fontSize: "15px",
      fontWeight: 900,
      cursor: "pointer",
    },
  };

  if (loading) {
  return <LoadingScreen text="Menunggu..." />;
}

  return (
    <div style={styles.page}>
      {toast.message && (
        <div style={styles.toast(toast.type)}>
          <span style={styles.toastIcon(toast.type)}>
            {toast.type === "success" ? <HiCheck /> : <HiXMark />}
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      <div style={styles.container}>
        <div style={styles.header}>
          <button type="button" style={styles.backBtn} onClick={() => navigate(-1)}>
            <HiOutlineArrowLeft />
          </button>

          <div>
            <div style={styles.title}>{("Profil Saya")}</div>
            <div style={styles.subtitle}>
              {("Kelola informasi profil dan akun Anda")}
            </div>
          </div>
        </div>

        <div style={styles.hero}>
          <div style={styles.banner} />

          <div style={styles.heroInfo}>
            <div style={styles.profileMain}>
              <div style={styles.avatarWrap}>
                <div style={styles.avatar}>
                  {previewPhoto ? (
                    <img src={previewPhoto} alt={("Foto profil")} style={styles.avatarImg} />
                  ) : (
                    initials
                  )}
                </div>

                <input
                  id="profile-photo-input"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handlePhotoChange}
                />

                <button
                  type="button"
                  style={styles.cameraBtn}
                  onClick={() =>
                    document.getElementById("profile-photo-input").click()
                  }
                >
                  <HiOutlineCamera />
                </button>

                {previewPhoto && (
                  <button
                    type="button"
                    style={styles.removeBtn}
                    onClick={handleRemovePhoto}
                  >
                    {("Hapus")}
                  </button>
                )}
              </div>

              <div>
                <div style={styles.heroName}>{name || "User"}</div>
                <div style={styles.heroEmail}>{email}</div>
                <div style={styles.badge}>
                  <HiOutlineCalendarDays />
                  {("Bergabung sejak Mei 2024")}
                </div>
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoIcon("#f4f1ff", "#6c5ce7")}>
                <HiOutlineUser />
              </div>
              <div>
                <div style={styles.infoLabel}>{("Nama Lengkap")}</div>
                <div style={styles.infoValue}>{name || "-"}</div>
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoIcon("#ffeaf1", "#f72d73")}>
                <HiOutlinePhone />
              </div>
              <div>
                <div style={styles.infoLabel}>{("Nomor Telepon")}</div>
                <div style={styles.infoValue}>{phone || "+62 xxx xxxx"}</div>
              </div>
            </div>

            <div style={styles.infoBox}>
              <div style={styles.infoIcon("#e4fbf5", "#22b693")}>
                <HiOutlineCalendarDays />
              </div>
              <div>
                <div style={styles.infoLabel}>{("Tanggal Lahir")}</div>
                <div style={styles.infoValue}>{birthDate || ("Belum diisi")}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.tabs}>
          <button
            type="button"
            style={styles.tab(activeTab === "profil")}
            onClick={() => setActiveTab("profil")}
          >
            <HiOutlineUser />
            {("Informasi Profil")}
          </button>

          <button
            type="button"
            style={styles.tab(activeTab === "keamanan")}
            onClick={() => setActiveTab("keamanan")}
          >
            <HiOutlineLockClosed />
            {("Keamanan")}
          </button>
        </div>

        {activeTab === "profil" && (
          <div style={styles.contentGrid}>
            <div style={styles.card}>
              <div style={styles.cardTitle}>{("Informasi Pribadi")}</div>
              <div style={styles.cardSub}>
                {("Perbarui informasi pribadi Anda")}
              </div>

              <div style={styles.formGrid}>
                <div>
                  <label style={styles.label}>{("Nama Lengkap")}</label>
                  <input
                    style={styles.input}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label style={styles.label}>{("Email")}</label>
                  <input style={styles.input} value={email} disabled />
                  <div style={styles.hint}>{("Email tidak dapat diubah")}</div>
                </div>

                <div>
                  <label style={styles.label}>{("Nomor Telepon")}</label>
                  <input
                    style={styles.input}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+62 xxx xxxx"
                  />
                </div>

                <div>
                  <label style={styles.label}>{("Tanggal Lahir")}</label>
                  <input
                    type="date"
                    style={styles.input}
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                  />
                </div>
              </div>

              <button type="button" style={styles.saveBtn} onClick={handleSave}>
                {("Simpan Perubahan")}
              </button>
            </div>

            <div style={styles.card}>
              <div style={styles.cardTitle}>{("Aktivitas Akun")}</div>
              <div style={styles.cardSub}>
                {("Ringkasan aktivitas akun Anda")}
              </div>

              <div style={styles.activityItem}>
                <div style={styles.infoIcon("#f4f1ff", "#6c5ce7")}>
                  <HiOutlineCalendarDays />
                </div>
                <div>
                  <div style={styles.activityText}>{("Terakhir Login")}</div>
                  <div style={styles.activityValue}>{("Hari ini")}</div>
                </div>
              </div>

              <div style={styles.activityItem}>
                <div style={styles.infoIcon("#e4fbf5", "#22b693")}>
                  <HiOutlineComputerDesktop />
                </div>
                <div>
                  <div style={styles.activityText}>{("Perangkat Aktif")}</div>
                  <div style={styles.activityValue}>{("1 perangkat")}</div>
                </div>
              </div>

              <div style={styles.activityItem}>
                <div style={styles.infoIcon("#ffeaf1", "#f72d73")}>
                  <HiOutlineShieldCheck />
                </div>
                <div>
                  <div style={styles.activityText}>{("Status Akun")}</div>
                  <div style={styles.activityValue}>
                    {("Aman")} <span style={styles.safeBadge}>{("Aman")}</span>
                  </div>
                </div>
              </div>

              <button type="button" style={styles.logoutBtn} onClick={handleLogout}>
                {("Logout")}
              </button>
            </div>
          </div>
        )}

        {activeTab === "keamanan" && (
          <div style={styles.card}>
            <div style={styles.cardTitle}>{("Keamanan Akun")}</div>
            <div style={styles.cardSub}>{("Ubah password akun Anda")}</div>

            <div style={styles.formGrid}>
              <div>
                <label style={styles.label}>{("Password Baru")}</label>
                <input
                  type="password"
                  style={styles.input}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={("Minimal 8 karakter")}
                />
              </div>

              <div>
                <label style={styles.label}>{("Konfirmasi Password")}</label>
                <input
                  type="password"
                  style={styles.input}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={("Ulangi password baru")}
                />
              </div>
            </div>

            <button
              type="button"
              style={styles.saveBtn}
              onClick={handleChangePassword}
            >
              {("Simpan Password")}
            </button>
          </div>
        )}
      </div>

      {showCrop && tempImage && (
        <CropPhotoModal
          image={tempImage}
          onClose={() => {
            setShowCrop(false);
            setTempImage(null);
          }}
          onCropDone={handleCropDone}
        />
      )}
    </div>
  );
}

export default Profile;