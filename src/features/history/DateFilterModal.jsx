import { useState } from "react";

function DateFilterModal({
  isDateModalOpen,
  setIsDateModalOpen,
  applyQuickFilter,
}) {
  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  if (!isDateModalOpen) return null;

  const years = [currentYear, currentYear - 1, currentYear - 2];

  const handleApplyMonth = () => {
    const monthValue = String(selectedMonth).padStart(2, "0");
    const value = `month-${selectedYear}-${monthValue}`;
    const label = `${monthNames[selectedMonth - 1]} ${selectedYear}`;

    applyQuickFilter(value, label);
  };

  const styles = {
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(15, 23, 42, 0.35)",
      zIndex: 999999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      boxSizing: "border-box",
    },
    modal: {
      width: "100%",
      maxWidth: "430px",
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      overflow: "hidden",
      boxShadow: "0 24px 60px rgba(15, 23, 42, 0.22)",
    },
    header: {
      background: "linear-gradient(135deg, #f72d73, #ef5b93)",
      color: "#ffffff",
      padding: "18px 22px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    headerTitle: {
      fontSize: "20px",
      fontWeight: 900,
    },
    closeBtn: {
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      border: "none",
      backgroundColor: "rgba(255,255,255,0.18)",
      color: "#ffffff",
      fontSize: "22px",
      cursor: "pointer",
    },
    body: {
      padding: "22px",
    },
    sectionLabel: {
      fontSize: "13px",
      color: "#9ca3af",
      fontWeight: 800,
      marginBottom: "10px",
    },
    quickBtn: {
      width: "100%",
      height: "48px",
      borderRadius: "14px",
      border: "1px solid #f6c6d8",
      backgroundColor: "#fff0f6",
      color: "#f72d73",
      fontSize: "16px",
      fontWeight: 900,
      cursor: "pointer",
      marginBottom: "20px",
    },
    fieldGroup: {
      marginBottom: "18px",
    },
    label: {
      display: "block",
      fontSize: "14px",
      fontWeight: 800,
      color: "#172033",
      marginBottom: "8px",
    },
    select: {
      width: "100%",
      height: "48px",
      borderRadius: "14px",
      border: "1px solid #e5e7eb",
      backgroundColor: "#ffffff",
      padding: "0 14px",
      fontSize: "15px",
      fontWeight: 700,
      color: "#172033",
      outline: "none",
      cursor: "pointer",
    },
    applyBtn: {
      width: "100%",
      height: "50px",
      border: "none",
      borderRadius: "16px",
      background: "linear-gradient(135deg, #f72d73, #ef5b93)",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: 900,
      cursor: "pointer",
      boxShadow: "0 10px 22px rgba(247,45,115,0.22)",
    },
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <div style={styles.headerTitle}>Filter Bulan</div>

          <button
            type="button"
            style={styles.closeBtn}
            onClick={() => setIsDateModalOpen(false)}
          >
            ×
          </button>
        </div>

        <div style={styles.body}>
          <div style={styles.sectionLabel}>Jalan pintas</div>

          <button
            type="button"
            style={styles.quickBtn}
            onClick={() => applyQuickFilter("thisMonth", "Bulan ini")}
          >
            Bulan ini
          </button>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Pilih Bulan</label>
            <select
              style={styles.select}
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
            >
              {monthNames.map((month, index) => (
                <option key={month} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Pilih Tahun</label>
            <select
              style={styles.select}
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <button type="button" style={styles.applyBtn} onClick={handleApplyMonth}>
            Terapkan Filter
          </button>
        </div>
      </div>
    </div>
  );
}

export default DateFilterModal;