import { useEffect, useState } from "react";
import { HiOutlineXMark } from "react-icons/hi2";
import { toast } from "react-toastify";
import { savingTargetIcons } from "../../utils/savingTargetIcons";

const formatRupiahInput = (value) => {
  const numberOnly = String(value || "").replace(/\D/g, "");
  if (!numberOnly) return "";
  return new Intl.NumberFormat("id-ID").format(Number(numberOnly));
};

const parseRupiahInput = (value) => {
  return Number(String(value || "").replace(/\D/g, ""));
};

function SavingTargetModal({ isOpen, onClose, onSubmit, editData }) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("target");
  const [savedAmount, setSavedAmount] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [deadline, setDeadline] = useState("");
  const [monthlySaving, setMonthlySaving] = useState("");

  useEffect(() => {
    if (isOpen) {
      setName(editData?.name || editData?.title || "");

      setIcon(editData?.icon || "target");

      setSavedAmount(
        editData?.savedAmount
          ? formatRupiahInput(editData.savedAmount)
          : ""
      );

      setTargetAmount(
        editData?.targetAmount
          ? formatRupiahInput(editData.targetAmount)
          : ""
      );

      setDeadline(
        editData?.deadline ||
          editData?.targetDate ||
          editData?.target_date ||
          ""
      );

      setMonthlySaving(
        editData?.monthlySaving
          ? formatRupiahInput(editData.monthlySaving)
          : ""
      );
    }
  }, [isOpen, editData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !targetAmount || !deadline) {
      toast.warning(
        "Mohon isi nama target, nominal target, dan tanggal target"
      );
      return;
    }

    const data = {
      name,
      title: name,
      icon,

      saved_amount: parseRupiahInput(savedAmount),
      target_amount: parseRupiahInput(targetAmount),
      monthly_saving: parseRupiahInput(monthlySaving),

      savedAmount: parseRupiahInput(savedAmount),
      targetAmount: parseRupiahInput(targetAmount),
      monthlySaving: parseRupiahInput(monthlySaving),

      deadline,
      target_date: deadline,
      targetDate: deadline,

      color: editData?.accent || editData?.color || "#7b5ce6",
      accent: editData?.accent || editData?.color || "#7b5ce6",

      thumb_bg: editData?.thumbBg || "#ebe4fb",
    };

    onSubmit(data);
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
      padding: "20px",
    },

    modal: {
      width: "100%",
      maxWidth: "560px",
      backgroundColor: "#ffffff",
      borderRadius: "22px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20, 18, 80, 0.18)",
      maxHeight: "90vh",
      overflowY: "auto",
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "18px",
    },

    title: {
      fontSize: "26px",
      fontWeight: 800,
      color: "#1f2b3d",
    },

    subtitle: {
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

    form: {
      display: "flex",
      flexDirection: "column",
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
    },

    iconTitle: {
      fontSize: "14px",
      fontWeight: 700,
      color: "#1f2b3d",
      marginBottom: "8px",
    },

    iconGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "10px",
      marginBottom: "4px",
    },

    iconButton: {
      height: "72px",
      borderRadius: "14px",
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
      fontSize: "12px",
      fontWeight: 700,
      color: "#1f2b3d",
      transition: "0.2s",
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
            <div style={styles.title}>
              {editData ? "Edit Target" : "Buat Target"}
            </div>

            <div style={styles.subtitle}>
              Atur target tabungan dan pantau progress-nya
            </div>
          </div>

          <button type="button" style={styles.closeBtn} onClick={onClose}>
            <HiOutlineXMark />
          </button>
        </div>

        <form style={styles.form} onSubmit={handleSubmit}>
          <div>
            <div style={styles.iconTitle}>Pilih Icon</div>

            <div style={styles.iconGrid}>
              {savingTargetIcons.map((item) => {
                const IconComponent = item.Icon;

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setIcon(item.key)}
                    style={{
                      ...styles.iconButton,

                      border:
                        icon === item.key
                          ? "2px solid #6f5cff"
                          : "1px solid #e7e9f3",

                      backgroundColor:
                        icon === item.key ? "#f3f0ff" : "#ffffff",

                      color:
                        icon === item.key ? "#6f5cff" : "#1f2b3d",
                    }}
                  >
                    <IconComponent size={22} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <input
            type="text"
            placeholder="Nama target"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Nominal terkumpul"
            value={savedAmount}
            onChange={(e) =>
              setSavedAmount(formatRupiahInput(e.target.value))
            }
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Nominal target"
            value={targetAmount}
            onChange={(e) =>
              setTargetAmount(formatRupiahInput(e.target.value))
            }
            style={styles.input}
          />

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Menabung per bulan"
            value={monthlySaving}
            onChange={(e) =>
              setMonthlySaving(formatRupiahInput(e.target.value))
            }
            style={styles.input}
          />

          <button type="submit" style={styles.saveBtn}>
            {editData ? "Simpan Perubahan" : "Simpan Target"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SavingTargetModal;