import { useEffect, useState } from "react";
import {
  HiOutlineXMark,
  HiOutlineCalendarDays,
  HiOutlineBell,
  HiOutlineTrash,
  HiOutlineBookmarkSquare,
} from "react-icons/hi2";
import {
  getGeneralSettings,
  saveGeneralSettings,
} from "../../utils/settingsStorage";

const currencyOptions = [
  "IDR (Rp)",
  "USD ($)",
  "EUR (€)",
  "GBP (£)",
  "JPY (¥)",
  "SGD (S$)",
  "MYR (RM)",
  "AUD (A$)",
  "CNY (¥)",
  "KRW (₩)",
  "THB (฿)",
];

function PengaturanUmumModal({ isOpen, onClose }) {
  const initialSettings = getGeneralSettings();

  const [currency, setCurrency] = useState(initialSettings.currency);
  const [dateFormat, setDateFormat] = useState(initialSettings.dateFormat);
  const [numberFormat, setNumberFormat] = useState(initialSettings.numberFormat);
  const [showTips, setShowTips] = useState(initialSettings.showTips);
  const [deleteConfirm, setDeleteConfirm] = useState(
    initialSettings.confirmDelete
  );
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const saved = getGeneralSettings();

    setCurrency(saved.currency || "IDR (Rupiah)");
    setDateFormat(saved.dateFormat || "DD/MM/YYYY");
    setNumberFormat(saved.numberFormat || "1.234.567 (Titik)");
    setShowTips(saved.showTips ?? true);
    setDeleteConfirm(saved.confirmDelete ?? true);
  }, [isOpen]);

  if (!isOpen) return null;

  const showToast = (msg, afterClose = true) => {
    setToast(msg);

    setTimeout(() => {
      setToast("");
      if (afterClose) onClose();
    }, 1200);
  };

  const handleSave = () => {
    const settings = {
      currency,
      dateFormat,
      numberFormat,
      showTips,
      confirmDelete: deleteConfirm,
    };

    saveGeneralSettings(settings);
    showToast("✅ Pengaturan berhasil disimpan");
  };

  const handleClearCache = () => {
    const confirmClear = window.confirm(
      "Yakin ingin membersihkan cache?\nData sementara aplikasi akan dihapus."
    );

    if (!confirmClear) return;

    sessionStorage.clear();
    window.dispatchEvent(new Event("spendly-settings-updated"));
    showToast("🧹 Cache berhasil dibersihkan");
  };

  const renderToggle = (checked, onClick) => (
    <button type="button" onClick={onClick} style={styles.toggle(checked)}>
      <span style={styles.toggleCircle} />
    </button>
  );

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {toast && <div style={styles.toast}>{toast}</div>}

        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>Pengaturan Umum</h2>
            <p style={styles.subtitle}>
              Sesuaikan format data dan preferensi aplikasi Spendly.
            </p>
          </div>

          <button type="button" style={styles.closeBtn} onClick={onClose}>
            <HiOutlineXMark />
          </button>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <div style={styles.iconBox("#eeeaff", "#6c5ce7")}>
              <HiOutlineCalendarDays />
            </div>
            <div>
              <div style={styles.sectionTitle}>Format Data</div>
              <div style={styles.sectionDesc}>Atur tampilan data keuangan</div>
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Mata Uang</label>
            <select
              style={styles.select}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {currencyOptions.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Format Tanggal</label>
            <select
              style={styles.select}
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
            >
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>

          <div style={styles.fieldLast}>
            <label style={styles.label}>Format Angka</label>
            <select
              style={styles.select}
              value={numberFormat}
              onChange={(e) => setNumberFormat(e.target.value)}
            >
              <option>1.234.567 (Titik)</option>
              <option>1,234,567 (Koma)</option>
            </select>
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <div style={styles.iconBox("#e4fbf5", "#22b693")}>
              <HiOutlineBell />
            </div>
            <div>
              <div style={styles.sectionTitle}>Preferensi Aplikasi</div>
              <div style={styles.sectionDesc}>Atur kenyamanan penggunaan</div>
            </div>
          </div>

          <div style={styles.settingRow}>
            <div>
              <div style={styles.settingTitle}>Tampilkan Tips</div>
              <div style={styles.settingDesc}>
                Tampilkan tips dan insight keuangan
              </div>
            </div>
            {renderToggle(showTips, () => setShowTips((prev) => !prev))}
          </div>

          <div style={styles.settingRowLast}>
            <div>
              <div style={styles.settingTitle}>Konfirmasi Hapus</div>
              <div style={styles.settingDesc}>
                Tampilkan konfirmasi sebelum hapus data
              </div>
            </div>
            {renderToggle(deleteConfirm, () =>
              setDeleteConfirm((prev) => !prev)
            )}
          </div>
        </div>

        <div style={styles.cacheBox}>
          <div style={styles.sectionHeader}>
            <div style={styles.iconBox("#fff3dc", "#f2b534")}>
              <HiOutlineTrash />
            </div>
            <div>
              <div style={styles.sectionTitle}>Bersihkan Cache</div>
              <div style={styles.sectionDesc}>Hapus data sementara aplikasi</div>
            </div>
          </div>

          <button type="button" style={styles.clearBtn} onClick={handleClearCache}>
            Bersihkan Cache
          </button>
        </div>

        <button type="button" style={styles.saveBtn} onClick={handleSave}>
          <HiOutlineBookmarkSquare />
          Simpan Pengaturan
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(31, 43, 61, 0.38)",
    backdropFilter: "blur(4px)",
    zIndex: 999999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
  },
  modal: {
    width: "100%",
    maxWidth: "600px",
    maxHeight: "92vh",
    overflowY: "auto",
    backgroundColor: "#ffffff",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 28px 80px rgba(31, 43, 61, 0.28)",
    border: "1px solid #ececf4",
    position: "relative",
  },
  toast: {
    position: "fixed",
    top: "24px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#1f2b3d",
    color: "#ffffff",
    padding: "14px 20px",
    borderRadius: "16px",
    fontSize: "14px",
    fontWeight: 900,
    boxShadow: "0 16px 36px rgba(31, 43, 61, 0.28)",
    zIndex: 1000000,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: "18px",
    marginBottom: "22px",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 900,
    color: "#1f2b3d",
  },
  subtitle: {
    margin: "9px 0 0",
    color: "#5f6678",
    fontWeight: 700,
    lineHeight: 1.5,
    fontSize: "14px",
  },
  closeBtn: {
    width: "48px",
    height: "48px",
    borderRadius: "16px",
    border: "none",
    backgroundColor: "#f4f5fb",
    color: "#5f6678",
    fontSize: "24px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  section: {
    backgroundColor: "#f7f8fc",
    borderRadius: "22px",
    padding: "18px",
    marginBottom: "14px",
    border: "1px solid #edf0f7",
  },
  cacheBox: {
    background: "linear-gradient(135deg, #fff8e8 0%, #ffffff 100%)",
    borderRadius: "22px",
    padding: "18px",
    marginBottom: "16px",
    border: "1px solid #ffe4ae",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  },
  iconBox: (bg, color) => ({
    width: "46px",
    height: "46px",
    borderRadius: "14px",
    backgroundColor: bg,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "23px",
    flexShrink: 0,
  }),
  sectionTitle: {
    fontSize: "18px",
    fontWeight: 900,
    color: "#1f2b3d",
  },
  sectionDesc: {
    marginTop: "3px",
    color: "#5f6678",
    fontSize: "13px",
    fontWeight: 700,
  },
  field: {
    marginBottom: "13px",
  },
  fieldLast: {
    marginBottom: 0,
  },
  label: {
    display: "block",
    marginBottom: "7px",
    fontSize: "14px",
    fontWeight: 900,
    color: "#1f2b3d",
  },
  select: {
    width: "100%",
    height: "46px",
    borderRadius: "14px",
    border: "1px solid #dfe3ee",
    backgroundColor: "#ffffff",
    color: "#1f2b3d",
    padding: "0 14px",
    fontSize: "14px",
    fontWeight: 800,
    outline: "none",
    cursor: "pointer",
    boxShadow: "0 8px 18px rgba(31, 43, 61, 0.03)",
  },
  settingRow: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "14px 16px",
    marginBottom: "12px",
    border: "1px solid #edf0f7",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
  },
  settingRowLast: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "14px 16px",
    border: "1px solid #edf0f7",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
  },
  settingTitle: {
    color: "#1f2b3d",
    fontWeight: 900,
    fontSize: "15px",
  },
  settingDesc: {
    color: "#5f6678",
    fontWeight: 700,
    fontSize: "13px",
    marginTop: "4px",
  },
  toggle: (checked) => ({
    width: "52px",
    height: "30px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: checked ? "#f72d73" : "#cfd3df",
    padding: "4px",
    cursor: "pointer",
    display: "flex",
    justifyContent: checked ? "flex-end" : "flex-start",
    alignItems: "center",
    flexShrink: 0,
    boxShadow: checked ? "0 8px 18px rgba(247, 45, 115, 0.28)" : "none",
  }),
  toggleCircle: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    backgroundColor: "#ffffff",
    display: "block",
  },
  clearBtn: {
    width: "100%",
    height: "48px",
    borderRadius: "16px",
    border: "1px solid #f2b534",
    backgroundColor: "#ffffff",
    color: "#d28c00",
    fontWeight: 900,
    cursor: "pointer",
  },
  saveBtn: {
    width: "100%",
    height: "54px",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#f72d73",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 900,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    boxShadow: "0 14px 28px rgba(247, 45, 115, 0.32)",
  },
};

export default PengaturanUmumModal;