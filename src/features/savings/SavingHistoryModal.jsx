import { useEffect, useState } from "react";
import { HiOutlineXMark, HiOutlineClock } from "react-icons/hi2";
import API from "../../api/api";
import { formatMoney } from "../../utils/formatMoney";

function SavingHistoryModal({ isOpen, onClose, target }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    if (!target?.id) return;

    setLoading(true);

    try {
      const res = await API.get(`/saving-targets/${target.id}/history`);

      const data = res.data?.data || [];

      const mapped = Array.isArray(data)
        ? data
            .map((item) => ({
              id: item.id,
              amount: Number(
                item.amount ||
                  item.nominal ||
                  item.saving_amount ||
                  0
              ),
              date:
                item.date ||
                item.created_at ||
                item.createdAt ||
                item.saving_date ||
                "",
            }))
            .filter((item) => item.amount > 0)
        : [];

      setHistory(mapped);
    } catch (err) {
      console.log(err);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && target?.id) {
      fetchHistory();
    } else {
      setHistory([]);
    }
  }, [isOpen, target]);

  if (!isOpen) return null;

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";

    const date = new Date(dateStr);

    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const styles = {
    overlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000000,
      padding: "20px",
    },

    modal: {
      width: "100%",
      maxWidth: "520px",
      backgroundColor: "#fff",
      borderRadius: "24px",
      padding: "24px",
      maxHeight: "80vh",
      overflowY: "auto",
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "18px",
    },

    title: {
      fontSize: "22px",
      fontWeight: "800",
      color: "#1f2b3d",
    },

    subtitle: {
      fontSize: "14px",
      color: "#6f7485",
      marginBottom: "18px",
      fontWeight: 600,
    },

    closeBtn: {
      border: "none",
      background: "transparent",
      fontSize: "24px",
      cursor: "pointer",
      color: "#5f6678",
    },

    historyList: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },

    historyItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px",
      borderRadius: "16px",
      backgroundColor: "#f7f8fc",
      border: "1px solid #e7e9f3",
    },

    itemLeft: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },

    amount: {
      fontSize: "16px",
      fontWeight: "800",
      color: "#22b693",
    },

    date: {
      fontSize: "13px",
      color: "#5f6678",
    },

    targetName: {
      fontSize: "12px",
      color: "#6f5cff",
      fontWeight: "700",
      textAlign: "right",
      maxWidth: "160px",
    },

    empty: {
      textAlign: "center",
      padding: "40px 0",
      color: "#5f6678",
    },

    emptyIcon: {
      fontSize: "40px",
      marginBottom: "12px",
      display: "block",
    },
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={styles.header}>
          <div style={styles.title}>
            Riwayat Tabungan
          </div>

          <button
            type="button"
            style={styles.closeBtn}
            onClick={onClose}
          >
            <HiOutlineXMark />
          </button>
        </div>

        <div style={styles.subtitle}>
          {target?.title || "Target Tabungan"}
        </div>

        {loading ? (
          <div style={styles.empty}>
            Memuat data...
          </div>
        ) : history.length === 0 ? (
          <div style={styles.empty}>
            <span style={styles.emptyIcon}>
              <HiOutlineClock />
            </span>

            <p>
              Belum ada riwayat penambahan tabungan.
            </p>
          </div>
        ) : (
          <div style={styles.historyList}>
            {history.map((item, index) => (
              <div
                key={item.id || index}
                style={styles.historyItem}
              >
                <div style={styles.itemLeft}>
                  <div style={styles.amount}>
                    + {formatMoney(item.amount)}
                  </div>

                  <div style={styles.date}>
                    {formatDate(item.date)}
                  </div>
                </div>

                <div style={styles.targetName}>
                  {target?.title || "Target Tabungan"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SavingHistoryModal;