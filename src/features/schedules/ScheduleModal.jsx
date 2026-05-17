import { useState } from "react";
import { HiOutlineXMark } from "react-icons/hi2";
import { toast } from "react-toastify";

const incomeCategories = ["Gaji", "Bonus", "Freelance", "Hadiah", "Investasi", "Lainnya"];

const expenseCategories = [
  "Makanan",
  "Transport",
  "Belanja",
  "Tagihan",
  "Internet",
  "Pendidikan",
  "Kesehatan",
  "Hiburan",
  "Rumah",
  "Lainnya",
];

const hours = Array.from({ length: 24 }, (_, index) =>
  String(index).padStart(2, "0")
);

const minutes = Array.from({ length: 60 }, (_, index) =>
  String(index).padStart(2, "0")
);

const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

function ScheduleModal({ isOpen, onClose, onSubmit, editData }) {
  const scheduleTime = editData?.time || "08:00";
  const splitTime = scheduleTime.split(":");

  const [formData, setFormData] = useState({
    title: editData?.title || "",
    subtitle: editData?.subtitle || "",
    type: editData?.type || "pengeluaran",
    category: editData?.category || "Makanan",
    date: editData?.date || getTodayDate(),
    hour: splitTime[0] || "08",
    minute: splitTime[1] || "00",
    frequency: editData?.frequency || "Sekali",
    status: editData?.status || "Mendatang",
  });

  if (!isOpen) return null;

  const categoryOptions =
    formData.type === "pemasukan" ? incomeCategories : expenseCategories;

  const updateField = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const changeType = (newType) => {
    setFormData((prevData) => ({
      ...prevData,
      type: newType,
      category:
        newType === "pemasukan" ? incomeCategories[0] : expenseCategories[0],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
  toast.warning("Mohon isi nama jadwal");
  return;
}

    const repeatMap = {
      Sekali: "none",
      "Setiap hari": "daily",
      "Setiap minggu": "weekly",
      "Setiap bulan": "monthly",
      "Setiap tahun": "monthly",
    };

    const scheduleData = {
      title: formData.title.trim(),
      type: formData.type,
      amount: 1,
      date: formData.date,
      time: `${formData.hour}:${formData.minute}`,
      repeat: repeatMap[formData.frequency] || "none",
      status: formData.status || "Mendatang",
      notes: formData.subtitle || "",
    };

    onSubmit(scheduleData);
  };

  const styles = {
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(25, 23, 70, 0.28)",
      backdropFilter: "blur(4px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1200,
    },
    modal: {
      width: "100%",
      maxWidth: "540px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20,18,80,0.18)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "18px",
    },
    titleStyle: {
      fontSize: "26px",
      fontWeight: 800,
      color: "#1f2b3d",
    },
    subtitleStyle: {
      fontSize: "14px",
      color: "#6f7485",
      marginTop: "6px",
    },
    closeBtn: {
      border: "none",
      backgroundColor: "transparent",
      fontSize: "26px",
      cursor: "pointer",
      color: "#5d6475",
    },
    tabs: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      backgroundColor: "#f6f7fb",
      borderRadius: "12px",
      marginBottom: "14px",
      overflow: "hidden",
      border: "1px solid #ececf4",
    },
    tab: (active, tabType) => ({
      border: "none",
      padding: "14px",
      fontWeight: 800,
      cursor: "pointer",
      backgroundColor: active
        ? tabType === "pemasukan"
          ? "#e4fbf5"
          : "#ffeaf1"
        : "transparent",
      color: active
        ? tabType === "pemasukan"
          ? "#22b693"
          : "#f72d73"
        : "#5d6475",
    }),
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
    },
    input: {
      width: "100%",
      height: "48px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "0 14px",
      boxSizing: "border-box",
      outline: "none",
      fontSize: "15px",
      color: "#1f2b3d",
      backgroundColor: "#ffffff",
    },
    textarea: {
      width: "100%",
      minHeight: "78px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "12px 14px",
      boxSizing: "border-box",
      outline: "none",
      resize: "none",
      fontSize: "15px",
      fontFamily: "Arial, sans-serif",
      color: "#1f2b3d",
    },
    saveBtn: {
      width: "100%",
      height: "50px",
      borderRadius: "14px",
      border: "none",
      background: "linear-gradient(90deg, #6f5cff 0%, #5a4df0 100%)",
      color: "#ffffff",
      fontWeight: 800,
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 10px 18px rgba(90,77,240,0.18)",
      marginTop: "4px",
    },
  };

  return (

  <div style={styles.overlay} onClick={onClose}>

      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <div style={styles.titleStyle}>
              {editData ? "Edit Jadwal" : "Tambah Jadwal"}
            </div>
            <div style={styles.subtitleStyle}>
              Atur jadwal pemasukan atau pengeluaran
            </div>
          </div>

          <button type="button" style={styles.closeBtn} onClick={onClose}>
            <HiOutlineXMark />
          </button>
        </div>

        <div style={styles.tabs}>
          <button
            type="button"
            style={styles.tab(formData.type === "pemasukan", "pemasukan")}
            onClick={() => changeType("pemasukan")}
          >
            ↓ Pemasukan
          </button>

          <button
            type="button"
            style={styles.tab(formData.type === "pengeluaran", "pengeluaran")}
            onClick={() => changeType("pengeluaran")}
          >
            ↑ Pengeluaran
          </button>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nama jadwal"
            value={formData.title}
            onChange={(e) => updateField("title", e.target.value)}
            style={styles.input}
          />

          <textarea
            placeholder="Deskripsi singkat"
            value={formData.subtitle}
            onChange={(e) => updateField("subtitle", e.target.value)}
            style={styles.textarea}
          />

          <div style={styles.row}>
            <select
              value={formData.category}
              onChange={(e) => updateField("category", e.target.value)}
              style={styles.input}
            >
              {categoryOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={formData.frequency}
              onChange={(e) => updateField("frequency", e.target.value)}
              style={styles.input}
            >
              <option value="Sekali">Sekali</option>
              <option value="Setiap hari">Setiap hari</option>
              <option value="Setiap minggu">Setiap minggu</option>
              <option value="Setiap bulan">Setiap bulan</option>
              <option value="Setiap tahun">Setiap tahun</option>
            </select>
          </div>

          <div style={styles.row}>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => updateField("date", e.target.value)}
              style={styles.input}
            />

            <div style={styles.row}>
              <select
                value={formData.hour}
                onChange={(e) => updateField("hour", e.target.value)}
                style={styles.input}
              >
                {hours.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={formData.minute}
                onChange={(e) => updateField("minute", e.target.value)}
                style={styles.input}
              >
                {minutes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <select
            value={formData.status}
            onChange={(e) => updateField("status", e.target.value)}
            style={styles.input}
          >
            <option value="Mendatang">Mendatang</option>
            <option value="Selesai">Selesai</option>
            <option value="Dibatalkan">Dibatalkan</option>
          </select>

          <button type="submit" style={styles.saveBtn}>
            {editData ? "Simpan Perubahan" : "Simpan Jadwal"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ScheduleModal;