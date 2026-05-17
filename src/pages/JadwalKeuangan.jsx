import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../features/dashboard/Banner";
import ScheduleSummaryCards from "../features/schedules/ScheduleSummaryCards";
import ScheduleList from "../features/schedules/ScheduleList";
import ScheduleCalendarPanel from "../features/schedules/ScheduleCalendarPanel";
import ScheduleModal from "../features/schedules/ScheduleModal";
import LoadingScreen from "../components/ui/LoadingScreen";
import API from "../api/api";
import {
  HiOutlinePlus,
  HiOutlineArrowLeft,
  HiOutlineCalendarDays,
  HiOutlineFunnel,
} from "react-icons/hi2";

function JadwalKeuangan() {
  const navigate = useNavigate();

  const today = new Date();
  const currentMonthLabel = today.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const [schedules, setSchedules] = useState([]);
  const [activeFilter, setActiveFilter] = useState("semua");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);

  const filterButtons = [
    { label: "Semua", value: "semua" },
    { label: "Pemasukan", value: "pemasukan" },
    { label: "Pengeluaran", value: "pengeluaran" },
    { label: "Mendatang", value: "mendatang" },
  ];

  useEffect(() => {
    fetchSchedules();
  }, []);

  const getCategoryName = (category) => {
    if (typeof category === "string") return category;

    return (
      category?.name ||
      category?.category_name ||
      category?.title ||
      category?.nama ||
      "Lainnya"
    );
  };

  const fetchSchedules = async () => {
  try {
    setLoading(true);

    const res = await API.get("/schedules");
    const data = res.data?.data || [];

    const mapped = data.map((item) => {
      const scheduleDescription =
        item.description ||
        item.notes ||
        item.desc ||
        item.detail ||
        item.keterangan ||
        "";

      return {
        id: item.id,
        title: item.title || item.name || "Jadwal",
        name: item.name || item.title || "Jadwal",
        subtitle: scheduleDescription || "Tidak ada deskripsi",
        type: item.type || "pengeluaran",
        amount: Number(item.amount || 0),
        date: item.date || item.schedule_date || item.due_date || "",
        time: item.time || "00:00",
        category: getCategoryName(item.category),
        description: scheduleDescription,
        notes: item.notes || item.description || "",
        status: item.status || "Aktif",
        repeat: item.repeat || item.repeat_type || "Tidak berulang",
        frequency:
          item.frequency ||
          item.repeat ||
          item.repeat_type ||
          "Tidak berulang",
      };
    });

    setSchedules(mapped);

    setLoading(false);
  } catch (err) {
    console.log("SCHEDULE ERROR:", err);

    setSchedules([]);

    setLoading(false);
  }
};

  const filteredSchedules = useMemo(() => {
    const safeSchedules = Array.isArray(schedules) ? schedules : [];

    const sorted = [...safeSchedules].sort((a, b) => {
      const dateA = new Date(`${a.date || ""}T${a.time || "00:00"}`);
      const dateB = new Date(`${b.date || ""}T${b.time || "00:00"}`);

      return dateA - dateB;
    });

    if (activeFilter === "semua") return sorted;

    if (activeFilter === "mendatang") {
      const now = new Date();

      return sorted.filter((item) => {
        const itemDate = new Date(`${item.date || ""}T${item.time || "00:00"}`);
        return itemDate >= now && item.status !== "Selesai";
      });
    }

    return sorted.filter((item) => item.type === activeFilter);
  }, [schedules, activeFilter]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";

    const [year, month, day] = String(dateString).split("-");

    if (!year || !month || !day) return "-";

    return `${day}/${month}/${year}`;
  };

  const handleOpenAdd = () => {
    setEditingSchedule(null);
    setIsModalOpen(true);
  };

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
  };

  const confirmDeleteSchedule = async () => {
    if (!deleteId) return;

    try {
      await API.delete(`/schedules/${deleteId}`);
      await fetchSchedules();
      setDeleteId(null);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Gagal menghapus jadwal");
    }
  };

  const cancelDeleteSchedule = () => {
    setDeleteId(null);
  };

  const handleSubmitSchedule = async (scheduleData) => {
    try {
      if (editingSchedule) {
        await API.put(`/schedules/${editingSchedule.id}`, scheduleData);
      } else {
        await API.post("/schedules", scheduleData);
      }

      await fetchSchedules();
      setEditingSchedule(null);
      setIsModalOpen(false);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Gagal menyimpan jadwal");
    }
  };

  const handleCloseModal = () => {
    setEditingSchedule(null);
    setIsModalOpen(false);
  };

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  const getFilterStyle = (value) => {
    const active = activeFilter === value;

    if (active) return { bg: "#2f2b7b", color: "#ffffff" };
    if (value === "pemasukan") return { bg: "#ffffff", color: "#22b693" };
    if (value === "pengeluaran") return { bg: "#ffffff", color: "#f72d73" };
    if (value === "mendatang") return { bg: "#ffffff", color: "#f2b534" };

    return { bg: "#ffffff", color: "#5d6475" };
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f7f8fc",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      boxSizing: "border-box",
    },
    container: {
      maxWidth: "1600px",
      width: "100%",
      margin: "0 auto",
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      padding: "32px",
      boxShadow: "0 20px 50px rgba(31,43,61,0.08)",
      boxSizing: "border-box",
    },
    headerTop: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      marginBottom: "20px",
    },
    backButton: {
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
      fontSize: "32px",
      fontWeight: 900,
      color: "#172033",
      lineHeight: 1.1,
    },
    subtitle: {
      color: "#6f7485",
      marginTop: "6px",
      fontWeight: 600,
      fontSize: "15px",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "24px",
      marginBottom: "22px",
      gap: "16px",
    },
    headingTitle: {
      fontSize: "28px",
      fontWeight: 900,
      color: "#172033",
      lineHeight: 1.1,
    },
    headingSubtitle: {
      color: "#6f7485",
      marginTop: "8px",
      fontWeight: 600,
      fontSize: "15px",
    },
    addButton: {
      backgroundColor: "#f72d73",
      color: "#ffffff",
      border: "none",
      borderRadius: "14px",
      padding: "13px 20px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: 800,
      boxShadow: "0 10px 22px rgba(247,45,115,0.22)",
      whiteSpace: "nowrap",
    },
    topActions: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "26px",
      marginBottom: "22px",
      gap: "16px",
      flexWrap: "wrap",
    },
    filterRow: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
      flexWrap: "wrap",
    },
    filterBtn: (bg, color) => ({
      border: "1px solid #ececf2",
      backgroundColor: bg,
      color,
      borderRadius: "999px",
      padding: "10px 16px",
      fontSize: "15px",
      fontWeight: 800,
      cursor: "pointer",
      boxShadow: bg === "#ffffff" ? "0 6px 14px rgba(31,43,61,0.04)" : "none",
    }),
    rightActions: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
      flexWrap: "wrap",
    },
    actionBtn: {
      border: "1px solid #ececf2",
      backgroundColor: "#ffffff",
      color: "#5d6475",
      borderRadius: "14px",
      padding: "11px 16px",
      fontSize: "15px",
      fontWeight: 700,
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      boxShadow: "0 6px 14px rgba(31,43,61,0.04)",
    },
    bodyGrid: {
      display: "grid",
      gridTemplateColumns: "2.3fr 1fr",
      gap: "22px",
      alignItems: "start",
    },
    modalOverlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(15, 23, 42, 0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 999999,
    },
    confirmModal: {
      width: "360px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "28px",
      textAlign: "center",
      boxShadow: "0 24px 60px rgba(15, 23, 42, 0.25)",
    },
    confirmIcon: {
      width: "54px",
      height: "54px",
      borderRadius: "50%",
      backgroundColor: "#ffe4e6",
      color: "#f72d73",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      fontWeight: 900,
      margin: "0 auto 16px",
    },
    confirmTitle: {
      fontSize: "22px",
      fontWeight: 900,
      color: "#172033",
      marginBottom: "10px",
    },
    confirmText: {
      fontSize: "14px",
      color: "#6f7485",
      marginBottom: "24px",
      lineHeight: 1.5,
    },
    confirmActions: {
      display: "flex",
      gap: "12px",
    },
    cancelBtn: {
      flex: 1,
      height: "44px",
      borderRadius: "12px",
      border: "1px solid #e5e7eb",
      backgroundColor: "#ffffff",
      color: "#5f6678",
      fontWeight: 800,
      cursor: "pointer",
    },
    deleteBtn: {
      flex: 1,
      height: "44px",
      borderRadius: "12px",
      border: "none",
      backgroundColor: "#f72d73",
      color: "#ffffff",
      fontWeight: 800,
      cursor: "pointer",
    },
  };
  if (loading) {
  return <LoadingScreen text="Menunggu..." />;
}
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerTop}>
          <button type="button" onClick={handleBack} style={styles.backButton}>
            <HiOutlineArrowLeft />
          </button>

          <div>
            <div style={styles.title}>Jadwal Keuangan</div>
            <div style={styles.subtitle}>
              Kelola jadwal pemasukan dan pengeluaranmu
            </div>
          </div>
        </div>

        <Banner />

        <div style={styles.header}>
          <div>
            <div style={styles.headingTitle}>Daftar Jadwal</div>
            <div style={styles.headingSubtitle}>
              Pantau semua jadwal keuanganmu
            </div>
          </div>

          <button type="button" style={styles.addButton} onClick={handleOpenAdd}>
            <HiOutlinePlus />
            Tambah Jadwal
          </button>
        </div>

        <ScheduleSummaryCards schedules={schedules} />

        <div style={styles.topActions}>
          <div style={styles.filterRow}>
            {filterButtons.map((item) => {
              const styleData = getFilterStyle(item.value);

              return (
                <button
                  key={item.value}
                  type="button"
                  style={styles.filterBtn(styleData.bg, styleData.color)}
                  onClick={() => setActiveFilter(item.value)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div style={styles.rightActions}>
            <button type="button" style={styles.actionBtn}>
              <HiOutlineCalendarDays />
              {currentMonthLabel}
            </button>

            <button type="button" style={styles.actionBtn}>
              <HiOutlineFunnel />
              Filter
            </button>
          </div>
        </div>

        <div style={styles.bodyGrid}>
          <ScheduleList
            schedules={filteredSchedules}
            formatDate={formatDate}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <ScheduleCalendarPanel schedules={schedules} />
        </div>
      </div>

      <ScheduleModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitSchedule}
        editData={editingSchedule}
      />

      {deleteId && (
        <div style={styles.modalOverlay}>
          <div style={styles.confirmModal}>
            <div style={styles.confirmIcon}>!</div>

            <div style={styles.confirmTitle}>Hapus Jadwal?</div>

            <div style={styles.confirmText}>
              Jadwal ini akan dihapus permanen dari daftar kamu.
            </div>

            <div style={styles.confirmActions}>
              <button
                type="button"
                style={styles.cancelBtn}
                onClick={cancelDeleteSchedule}
              >
                Batal
              </button>

              <button
                type="button"
                style={styles.deleteBtn}
                onClick={confirmDeleteSchedule}
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JadwalKeuangan;