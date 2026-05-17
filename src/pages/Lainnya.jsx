import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import Banner from "../features/dashboard/Banner";
import PengaturanUmumModal from "../components/ui/PengaturanUmumModal";
import API from "../api/api";
import Toast from "../components/ui/Toast";
import {
  HiOutlineArrowRight,
  HiOutlineArrowDownTray,
  HiOutlineDocumentDuplicate,
  HiOutlineArrowPath,
  HiOutlineInformationCircle,
  HiOutlineBell,
  HiOutlineCog6Tooth,
  HiOutlineShieldCheck,
  HiOutlineLightBulb,
  HiOutlineCalendarDays,
  HiOutlineRocketLaunch,
  HiOutlineXMark,
  HiOutlineCheckCircle,
  HiOutlineChevronDown,
} from "react-icons/hi2";

function Lainnya() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("lainnya");
  const [modalType, setModalType] = useState(null);
  const [openModalItem, setOpenModalItem] = useState(0);
  const [isPengaturanOpen, setIsPengaturanOpen] = useState(false);
  const [settingsVersion, setSettingsVersion] = useState(0);
  const [isResetting, setIsResetting] = useState(false);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });

    setTimeout(() => {
      setToast({ message: "", type: "success" });
    }, 2500);
  };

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

  const getStorageData = () => ({
    transactions: JSON.parse(localStorage.getItem("transactions") || "[]"),
    schedules: JSON.parse(localStorage.getItem("financialSchedules") || "[]"),
    savingTargets: JSON.parse(localStorage.getItem("savingTargets") || "[]"),
    settings: JSON.parse(localStorage.getItem("general_settings") || "{}"),
    exportedAt: new Date().toISOString(),
  });

  const downloadFile = (filename, content, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleExportCSV = async () => {
    try {
      const res = await API.get("/transactions", {
        params: { per_page: 100 },
      });

      const transactions = res.data?.data?.items || res.data?.data || [];

      if (transactions.length === 0) {
        showToast("Belum ada data transaksi untuk diexport.", "error");
        return;
      }

      const header = ["Tanggal", "Tipe", "Kategori", "Jumlah", "Deskripsi"];

      const rows = transactions.map((item) => [
        item.date || "",
        item.type || "",
        item.category || "",
        item.amount || 0,
        item.description || item.notes || "",
      ]);

      const csvContent = [header, ...rows]
        .map((row) => row.map((cell) => `"${cell}"`).join(","))
        .join("\n");

      downloadFile(
        "spendly-transaksi.csv",
        csvContent,
        "text/csv;charset=utf-8;"
      );

      showToast("Data berhasil diexport.", "success");
    } catch (err) {
      console.log(err);
      showToast("Gagal mengambil data untuk export.", "error");
    }
  };

  const handleBackupData = () => {
    const data = getStorageData();

    downloadFile(
      "spendly-backup.json",
      JSON.stringify(data, null, 2),
      "application/json"
    );

    showToast("Backup data berhasil dibuat.", "success");
  };

  const handleResetData = async () => {
    setIsResetting(true);

    try {
      await API.post("/profile/reset-data");

      localStorage.removeItem("transactions");
      localStorage.removeItem("financialSchedules");
      localStorage.removeItem("savingTargets");

      showToast("Data berhasil direset.", "success");
      navigate("/");
    } catch (err) {
      console.log(err);
      showToast("Gagal mereset data.", "error");
    } finally {
      setIsResetting(false);
    }
  };

  const modalContent = {
    privacy: {
      title: "Keamanan & Privasi",
      text: "Semua data kamu tersimpan secara lokal di browser perangkat ini.",
      color: "#22b693",
      bg: "#e4fbf5",
      icon: <HiOutlineShieldCheck />,
      footerIcon: <HiOutlineShieldCheck />,
      footerText: "Spendly bekerja 100% offline di perangkat kamu.",
      items: [
        {
          icon: <HiOutlineShieldCheck />,
          title: "Data tidak dikirim ke server.",
          desc: "Semua informasi tetap di perangkat kamu dan tidak dikirim ke pihak mana pun.",
          points: [
            "Data transaksi tersimpan secara lokal.",
            "Tidak ada sinkronisasi otomatis ke cloud.",
            "Aplikasi tetap bisa digunakan secara offline.",
          ],
        },
        {
          icon: <HiOutlineDocumentDuplicate />,
          title: "Backup data bisa kamu simpan sendiri.",
          desc: "Kamu bisa mengekspor dan menyimpan cadangan data kapan saja.",
          points: [
            "Backup dilakukan secara manual.",
            "File backup bisa disimpan di perangkat kamu.",
            "Data bisa dipindahkan ke perangkat lain.",
          ],
        },
        {
          icon: <HiOutlineArrowPath />,
          title: "Reset data akan menghapus semua data lokal.",
          desc: "Semua data di perangkat ini akan dihapus permanen.",
          points: [
            "Semua transaksi akan terhapus.",
            "Pengaturan aplikasi akan kembali ke awal.",
            "Lakukan backup sebelum reset data.",
          ],
        },
      ],
    },

    notification: {
      title: "Notifikasi",
      text: "Atur pengingat agar aktivitas keuangan kamu tetap terpantau.",
      color: "#14b8a6",
      bg: "#ccfbf1",
      icon: <HiOutlineBell />,
      footerIcon: <HiOutlineBell />,
      footerText: "Spendly akan mengingatkan aktivitas pentingmu.",
      items: [
        {
          icon: <HiOutlineArrowDownTray />,
          title: "Notifikasi jadwal pemasukan.",
          desc: "Ingatkan kamu saat ada jadwal pemasukan yang perlu dicatat.",
          points: [
            "Pengingat gaji atau pemasukan rutin.",
            "Membantu catatan pemasukan tetap rapi.",
            "Cocok untuk pemasukan bulanan.",
          ],
        },
        {
          icon: <HiOutlineDocumentDuplicate />,
          title: "Notifikasi jadwal pengeluaran.",
          desc: "Bantu kamu mengingat tagihan dan pengeluaran rutin.",
          points: [
            "Cocok untuk listrik, internet, cicilan, dan langganan.",
            "Mengurangi risiko lupa bayar.",
            "Membantu arus kas lebih terkontrol.",
          ],
        },
        {
          icon: <HiOutlineRocketLaunch />,
          title: "Notifikasi target tabungan.",
          desc: "Pantau progres tabungan agar target lebih mudah tercapai.",
          points: [
            "Ingatkan kamu untuk menabung rutin.",
            "Pantau progres target tabungan.",
            "Bantu menjaga kebiasaan finansial.",
          ],
        },
      ],
    },

    about: {
      title: "Tentang Spendly",
      text: "Spendly membantu kamu mencatat dan mengelola keuangan pribadi.",
      color: "#7b5ce6",
      bg: "#f1edff",
      icon: <HiOutlineInformationCircle />,
      footerIcon: <HiOutlineRocketLaunch />,
      footerText:
        "Spendly dibuat untuk membantu kamu lebih sadar dengan kondisi keuangan.",
      items: [
        {
          icon: <HiOutlineArrowDownTray />,
          title: "Catat pemasukan dan pengeluaran.",
          desc: "Simpan semua transaksi harian agar keuangan lebih mudah dipantau.",
          points: [
            "Tambah transaksi pemasukan.",
            "Tambah transaksi pengeluaran.",
            "Kelompokkan berdasarkan kategori.",
          ],
        },
        {
          icon: <HiOutlineRocketLaunch />,
          title: "Buat target tabungan.",
          desc: "Atur tujuan tabungan dan pantau progresnya secara berkala.",
          points: [
            "Buat target sesuai kebutuhan.",
            "Tambah saldo tabungan.",
            "Pantau persentase progres.",
          ],
        },
        {
          icon: <HiOutlineCalendarDays />,
          title: "Atur jadwal keuangan.",
          desc: "Kelola pemasukan dan pengeluaran rutin dalam satu tempat.",
          points: [
            "Buat jadwal pemasukan.",
            "Buat jadwal pengeluaran.",
            "Bantu mengingat transaksi rutin.",
          ],
        },
        {
          icon: <HiOutlineLightBulb />,
          title: "Lihat analisis keuangan.",
          desc: "Gunakan grafik untuk memahami kebiasaan pemasukan dan pengeluaran.",
          points: [
            "Lihat ringkasan keuangan.",
            "Pantau grafik pengeluaran.",
            "Evaluasi kondisi keuangan.",
          ],
        },
      ],
    },

    help: {
      title: "Bantuan & Dukungan",
      text: "Gunakan panduan ini untuk memahami menu utama Spendly.",
      color: "#22b693",
      bg: "#e4fbf5",
      icon: <HiOutlineLightBulb />,
      footerIcon: <HiOutlineInformationCircle />,
      footerText:
        "Pilih menu sesuai kebutuhanmu untuk mulai mengelola keuangan.",
      items: [
        {
          icon: <HiOutlineRocketLaunch />,
          title: "Home",
          desc: "Gunakan Home untuk melihat ringkasan kondisi keuangan.",
          points: [
            "Lihat total saldo.",
            "Lihat pemasukan dan pengeluaran.",
            "Pantau ringkasan terbaru.",
          ],
        },
        {
          icon: <HiOutlineLightBulb />,
          title: "Analisis",
          desc: "Gunakan Analisis untuk melihat grafik dan evaluasi keuangan.",
          points: [
            "Lihat grafik transaksi.",
            "Bandingkan pemasukan dan pengeluaran.",
            "Bantu ambil keputusan keuangan.",
          ],
        },
        {
          icon: <HiOutlineDocumentDuplicate />,
          title: "Riwayat",
          desc: "Gunakan Riwayat untuk melihat daftar transaksi.",
          points: [
            "Cari transaksi lama.",
            "Lihat detail transaksi.",
            "Kelola data transaksi.",
          ],
        },
        {
          icon: <HiOutlineCog6Tooth />,
          title: "Lainnya",
          desc: "Gunakan Lainnya untuk export, backup, reset, dan pengaturan.",
          points: [
            "Export data transaksi.",
            "Backup data aplikasi.",
            "Atur preferensi aplikasi.",
          ],
        },
      ],
    },
  };

  const styles = {
    page: {
      height: "100vh",
      overflow: "hidden",
      backgroundColor: "#f7f7f7",
      fontFamily: "Arial, sans-serif",
    },
    shell: {
      display: "flex",
      height: "100vh",
    },
    main: {
      flex: 1,
      overflowY: "auto",
      backgroundColor: "#f7f7f7",
    },
    content: {
      padding: "30px 32px 40px",
    },
    title: {
      fontSize: "30px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "8px",
    },
    subtitle: {
      fontSize: "16px",
      color: "#5f6678",
      marginBottom: "28px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "1.25fr 1fr",
      gap: "22px",
      marginBottom: "22px",
    },
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      padding: "24px",
      boxShadow: "0 12px 28px rgba(31, 43, 61, 0.06)",
      border: "1px solid #ececf4",
    },
    sectionTitle: {
      fontSize: "19px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "20px",
    },
    featureGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "18px",
    },
    featureCard: {
      border: "1px solid #ececf4",
      borderRadius: "20px",
      padding: "18px",
      backgroundColor: "#ffffff",
      boxShadow: "0 8px 18px rgba(31, 43, 61, 0.03)",
    },
    featureTop: {
      display: "flex",
      gap: "14px",
      alignItems: "center",
      marginBottom: "18px",
    },
    iconBox: (bg, color) => ({
      width: "58px",
      height: "58px",
      borderRadius: "18px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      flexShrink: 0,
    }),
    featureTitle: {
      fontSize: "17px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "6px",
    },
    featureText: {
      fontSize: "14px",
      color: "#5f6678",
      lineHeight: 1.45,
      fontWeight: 600,
    },
    featureButton: (bg, color) => ({
      width: "100%",
      height: "48px",
      border: "none",
      borderRadius: "15px",
      backgroundColor: bg,
      color,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 16px",
      fontWeight: 900,
      cursor: "pointer",
      fontSize: "14px",
    }),
    listCard: {
      border: "1px solid #ececf4",
      borderRadius: "20px",
      overflow: "hidden",
      backgroundColor: "#ffffff",
    },
    listItem: {
      width: "100%",
      border: "none",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px",
      cursor: "pointer",
      borderBottom: "1px solid #ececf4",
    },
    listLeft: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      textAlign: "left",
    },
    listTitle: {
      fontSize: "17px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "5px",
    },
    listText: {
      fontSize: "14px",
      color: "#5f6678",
      fontWeight: 600,
    },
    arrow: {
      color: "#5f6678",
      fontSize: "22px",
      flexShrink: 0,
    },
    tips: {
      background: "linear-gradient(135deg, #f3efff 0%, #fff7fb 100%)",
      borderRadius: "24px",
      padding: "24px 28px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 12px 28px rgba(31, 43, 61, 0.06)",
      border: "1px solid #ececf4",
    },
    tipsLeft: {
      display: "flex",
      alignItems: "center",
      gap: "18px",
    },
    tipsTitle: {
      fontSize: "19px",
      fontWeight: 900,
      color: "#1f2b3d",
      marginBottom: "8px",
    },
    tipsText: {
      fontSize: "15px",
      color: "#5f6678",
      lineHeight: 1.5,
      maxWidth: "760px",
      fontWeight: 600,
    },
    illustration: {
      fontSize: "62px",
    },
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(31, 43, 61, 0.35)",
      backdropFilter: "blur(8px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999999,
      padding: "24px",
    },
    modernModal: {
      position: "relative",
      width: "min(640px, 100%)",
      maxHeight: "90vh",
      overflowY: "auto",
      backgroundColor: "rgba(255, 255, 255, 0.96)",
      borderRadius: "30px",
      padding: "32px",
      boxShadow: "0 30px 80px rgba(15, 23, 42, 0.22)",
      border: "1px solid #ececf4",
    },
    modernCloseBtn: {
      position: "absolute",
      top: "24px",
      right: "24px",
      width: "48px",
      height: "48px",
      border: "none",
      borderRadius: "16px",
      backgroundColor: "#f5f6fb",
      color: "#475569",
      cursor: "pointer",
      fontSize: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    modernModalHeader: {
      display: "flex",
      alignItems: "center",
      gap: "24px",
      paddingRight: "54px",
      marginBottom: "26px",
    },
    modernHeroIcon: {
      width: "106px",
      height: "106px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "54px",
      flexShrink: 0,
    },
    modernModalTitle: {
      fontSize: "32px",
      lineHeight: 1.1,
      fontWeight: 900,
      color: "#14213d",
      marginBottom: "10px",
    },
    modernModalText: {
      fontSize: "16px",
      lineHeight: 1.55,
      fontWeight: 600,
      color: "#64748b",
    },
    modernModalList: {
      display: "flex",
      flexDirection: "column",
      gap: "14px",
    },
    modernModalCard: {
      border: "1px solid #e6eaf2",
      borderRadius: "22px",
      backgroundColor: "#ffffff",
      overflow: "hidden",
      transition: "0.2s ease",
    },
    modernModalCardHead: {
      width: "100%",
      border: "none",
      backgroundColor: "transparent",
      padding: "18px",
      display: "flex",
      alignItems: "center",
      gap: "18px",
      textAlign: "left",
      cursor: "pointer",
    },
    modernCardIcon: {
      width: "64px",
      height: "64px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "30px",
      flexShrink: 0,
    },
    modernCardText: {
      flex: 1,
    },
    modernCardTitle: {
      fontSize: "17px",
      fontWeight: 900,
      color: "#14213d",
      marginBottom: "7px",
    },
    modernCardDesc: {
      fontSize: "14px",
      lineHeight: 1.55,
      fontWeight: 600,
      color: "#64748b",
    },
    modernCardActions: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      fontSize: "22px",
      flexShrink: 0,
    },
    modernDropdown: {
      padding: "0 20px 18px 100px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },
    modernPoint: {
      display: "flex",
      alignItems: "center",
      gap: "9px",
      fontSize: "14px",
      fontWeight: 600,
      color: "#475569",
    },
    modernFooter: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "20px",
      marginTop: "24px",
    },
    modernFooterInfo: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "16px 18px",
      borderRadius: "18px",
    },
    modernFooterIcon: {
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      flexShrink: 0,
    },
    modernFooterText: {
      margin: 0,
      fontSize: "14px",
      lineHeight: 1.5,
      fontWeight: 600,
      color: "#64748b",
    },
  };

  const activeModal = modalType ? modalContent[modalType] : null;

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

        <main style={styles.main}>
          <Topbar />
          <Banner />

          <div style={styles.content}>
            <div style={styles.title}>Lainnya</div>
            <div style={styles.subtitle}>
              Kelola pengaturan dan data keuanganmu
            </div>

            <div style={styles.grid}>
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Target & Perencanaan</div>

                <div style={styles.featureGrid}>
                  <div style={styles.featureCard}>
                    <div style={styles.featureTop}>
                      <div style={styles.iconBox("#e4fbf5", "#22b693")}>
                        <HiOutlineRocketLaunch />
                      </div>

                      <div>
                        <div style={styles.featureTitle}>Target Tabungan</div>
                        <div style={styles.featureText}>
                          Pantau dan kelola target tabunganmu
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      style={styles.featureButton("#eafaf6", "#1f9f80")}
                      onClick={() => navigate("/target-tabungan")}
                    >
                      Lihat & Kelola
                      <HiOutlineArrowRight />
                    </button>
                  </div>

                  <div style={styles.featureCard}>
                    <div style={styles.featureTop}>
                      <div style={styles.iconBox("#f1edff", "#7b5ce6")}>
                        <HiOutlineCalendarDays />
                      </div>

                      <div>
                        <div style={styles.featureTitle}>Jadwal Keuangan</div>
                        <div style={styles.featureText}>
                          Kelola jadwal pemasukan dan pengeluaran rutin
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      style={styles.featureButton("#f4f1ff", "#6f5cff")}
                      onClick={() => navigate("/jadwal-keuangan")}
                    >
                      Lihat Jadwal
                      <HiOutlineArrowRight />
                    </button>
                  </div>
                </div>
              </div>

              <div style={styles.card}>
                <div style={styles.sectionTitle}>Data & Laporan</div>

                <div style={styles.listCard}>
                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={handleExportCSV}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#eaf7ff", "#2ba7df")}>
                        <HiOutlineArrowDownTray />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Export Data</div>
                        <div style={styles.listText}>
                          Unduh data transaksi dalam format CSV
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={handleBackupData}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#fff3df", "#f2a91f")}>
                        <HiOutlineDocumentDuplicate />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Backup Data</div>
                        <div style={styles.listText}>
                          Cadangkan semua data keuangan secara manual
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>
                </div>
              </div>
            </div>

            <div style={styles.grid}>
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Pengaturan Aplikasi</div>

                <div style={styles.listCard}>
                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={() => setIsPengaturanOpen(true)}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#ffeaf1", "#f72d73")}>
                        <HiOutlineCog6Tooth />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Pengaturan Umum</div>
                        <div style={styles.listText}>
                          Format data, tips, konfirmasi hapus, dan cache
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={() => {
                      setOpenModalItem(0);
                      setModalType("privacy");
                    }}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#f1edff", "#7b5ce6")}>
                        <HiOutlineShieldCheck />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Keamanan & Privasi</div>
                        <div style={styles.listText}>
                          Kelola keamanan akun dan data pribadi
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={() => {
                      setOpenModalItem(0);
                      setModalType("notification");
                    }}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#e4fbf5", "#22b693")}>
                        <HiOutlineBell />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Notifikasi</div>
                        <div style={styles.listText}>
                          Atur preferensi notifikasi
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>
                </div>
              </div>

              <div style={styles.card}>
                <div style={styles.sectionTitle}>Lainnya</div>

                <div style={styles.listCard}>
                  <button
                    type="button"
                    style={{
                      ...styles.listItem,
                      opacity: isResetting ? 0.6 : 1,
                    }}
                    onClick={handleResetData}
                    disabled={isResetting}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#f1edff", "#7b5ce6")}>
                        <HiOutlineArrowPath />
                      </div>

                      <div>
                        <div style={styles.listTitle}>
                          {isResetting ? "Mereset..." : "Reset Data"}
                        </div>
                        <div style={styles.listText}>
                          Hapus semua data dan mulai dari awal
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={() => {
                      setOpenModalItem(0);
                      setModalType("about");
                    }}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#ffeaf1", "#f72d73")}>
                        <HiOutlineInformationCircle />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Tentang Spendly</div>
                        <div style={styles.listText}>
                          Informasi tentang aplikasi Spendly
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>

                  <button
                    type="button"
                    style={styles.listItem}
                    onClick={() => {
                      setOpenModalItem(0);
                      setModalType("help");
                    }}
                  >
                    <div style={styles.listLeft}>
                      <div style={styles.iconBox("#e4fbf5", "#22b693")}>
                        <HiOutlineBell />
                      </div>

                      <div>
                        <div style={styles.listTitle}>Bantuan & Dukungan</div>
                        <div style={styles.listText}>
                          Pusat bantuan dan kontak aplikasi
                        </div>
                      </div>
                    </div>

                    <HiOutlineArrowRight style={styles.arrow} />
                  </button>
                </div>
              </div>
            </div>

            <div style={styles.tips}>
              <div style={styles.tipsLeft}>
                <div style={styles.iconBox("#ede6ff", "#7b5ce6")}>
                  <HiOutlineLightBulb />
                </div>

                <div>
                  <div style={styles.tipsTitle}>Tips Mengelola Keuangan</div>
                  <div style={styles.tipsText}>
                    Buat target tabungan yang realistis, catat setiap transaksi,
                    dan evaluasi pengeluaran secara rutin untuk mencapai kondisi
                    keuangan yang lebih baik.
                  </div>
                </div>
              </div>

              <div style={styles.illustration}>👛</div>
            </div>
          </div>
        </main>
      </div>

      <PengaturanUmumModal
        isOpen={isPengaturanOpen}
        onClose={() => setIsPengaturanOpen(false)}
      />

      {activeModal && (
        <div style={styles.overlay} onClick={() => setModalType(null)}>
          <div style={styles.modernModal} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              style={styles.modernCloseBtn}
              onClick={() => setModalType(null)}
            >
              <HiOutlineXMark />
            </button>

            <div style={styles.modernModalHeader}>
              <div
                style={{
                  ...styles.modernHeroIcon,
                  backgroundColor: activeModal.bg,
                  color: activeModal.color,
                }}
              >
                {activeModal.icon}
              </div>

              <div>
                <div style={styles.modernModalTitle}>{activeModal.title}</div>
                <div style={styles.modernModalText}>{activeModal.text}</div>
              </div>
            </div>

            <div style={styles.modernModalList}>
              {activeModal.items.map((item, index) => (
                <div
                  key={item.title}
                  style={{
                    ...styles.modernModalCard,
                    borderColor:
                      openModalItem === index ? activeModal.bg : "#e6eaf2",
                    boxShadow:
                      openModalItem === index
                        ? "0 14px 34px rgba(15, 23, 42, 0.08)"
                        : "none",
                  }}
                >
                  <button
                    type="button"
                    style={styles.modernModalCardHead}
                    onClick={() =>
                      setOpenModalItem(openModalItem === index ? null : index)
                    }
                  >
                    <div
                      style={{
                        ...styles.modernCardIcon,
                        backgroundColor: activeModal.bg,
                        color: activeModal.color,
                      }}
                    >
                      {item.icon}
                    </div>

                    <div style={styles.modernCardText}>
                      <div style={styles.modernCardTitle}>{item.title}</div>
                      <div style={styles.modernCardDesc}>{item.desc}</div>
                    </div>

                    <div
                      style={{
                        ...styles.modernCardActions,
                        color: activeModal.color,
                      }}
                    >
                      <HiOutlineCheckCircle />
                      <HiOutlineChevronDown
                        style={{
                          color: "#475569",
                          transition: "0.2s ease",
                          transform:
                            openModalItem === index
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                        }}
                      />
                    </div>
                  </button>

                  {openModalItem === index && (
                    <div style={styles.modernDropdown}>
                      {item.points.map((point) => (
                        <div key={point} style={styles.modernPoint}>
                          <HiOutlineCheckCircle
                            color={activeModal.color}
                            size={16}
                          />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={styles.modernFooter}>
              <div
                style={{
                  ...styles.modernFooterInfo,
                  backgroundColor: activeModal.bg,
                }}
              >
                <div
                  style={{
                    ...styles.modernFooterIcon,
                    backgroundColor: "#ffffff",
                    color: activeModal.color,
                  }}
                >
                  {activeModal.footerIcon}
                </div>

                <p style={styles.modernFooterText}>{activeModal.footerText}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Toast message={toast.message} type={toast.type} />
    </div>
  );
}

export default Lainnya;