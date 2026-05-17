import {
  HiOutlinePencilSquare,
  HiOutlineTrash,
} from "react-icons/hi2";

function HistoryList({
  filteredTransactions,
  getHistoryIcon,
  formatDisplayDate,
  formatRupiah,
  onEditTransaction,
  onDeleteTransaction,
}) {
  const styles = {
    historyBox: {
      marginTop: "34px",
      backgroundColor: "#ececec",
      borderRadius: "22px",
      padding: "16px",
    },

    historyHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "14px",
      padding: "0 8px",
    },

    historyTitle: {
      color: "#7f7f7f",
      fontSize: "16px",
      fontWeight: 700,
    },

    historyCount: {
      color: "#9a9a9a",
      fontSize: "13px",
      fontWeight: 600,
      backgroundColor: "#f7f7f7",
      padding: "6px 10px",
      borderRadius: "999px",
    },

    listWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },

    historyItem: {
      backgroundColor: "#ffffff",
      borderRadius: "18px",
      padding: "14px 18px",
      display: "grid",
      gridTemplateColumns: "64px 1fr 130px 150px 94px",
      alignItems: "center",
      gap: "14px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.03)",
    },

    historyIcon: (bg, color) => ({
      width: "44px",
      height: "44px",
      borderRadius: "14px",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
    }),

    historyInfo: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },

    historyCategory: {
      fontSize: "17px",
      fontWeight: 800,
      color: "#1f2b3d",
    },

    historyDesc: {
      fontSize: "13px",
      color: "#7b8190",
    },

    historyDate: {
      fontSize: "14px",
      color: "#7b8190",
      textAlign: "center",
    },

    historyAmount: (type) => ({
      fontSize: "16px",
      fontWeight: 800,
      color: type === "pemasukan" ? "#22b693" : "#1f2b3d",
      textAlign: "right",
    }),

    actionWrap: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "8px",
    },

    actionButton: (color, bg) => ({
      width: "38px",
      height: "38px",
      borderRadius: "12px",
      border: "none",
      backgroundColor: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      cursor: "pointer",
    }),

    emptyWrap: {
      backgroundColor: "#ffffff",
      borderRadius: "18px",
      padding: "24px",
      textAlign: "center",
    },

    emptyText: {
      color: "#7b8190",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.historyBox}>
      <div style={styles.historyHeader}>
        <div style={styles.historyTitle}>Riwayat</div>

        <div style={styles.historyCount}>
          {filteredTransactions.length} transaksi
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div style={styles.emptyWrap}>
          <div style={styles.emptyText}>
            Belum ada transaksi pada filter tanggal ini.
          </div>
        </div>
      ) : (
        <div style={styles.listWrap}>
          {filteredTransactions.map((item) => {
            const iconData = getHistoryIcon(item.category, item.category_obj);

            return (
              <div key={item.id} style={styles.historyItem}>
                <div style={styles.historyIcon(iconData.bg, iconData.color)}>
                  {iconData.icon}
                </div>

                <div style={styles.historyInfo}>
                  <div style={styles.historyCategory}>{item.category}</div>

                  <div style={styles.historyDesc}>
                    {item.description ||
                      item.notes ||
                      "Transaksi keuangan"}
                  </div>
                </div>

                <div style={styles.historyDate}>
                  {formatDisplayDate(item.date)}
                </div>

                <div style={styles.historyAmount(item.type)}>
                  {item.type === "pemasukan" ? "+ " : ""}
                  {formatRupiah(item.amount)}
                </div>

                <div style={styles.actionWrap}>
                  <button
                    type="button"
                    style={styles.actionButton("#7b5ce6", "#f3efff")}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditTransaction(item);
                    }}
                  >
                    <HiOutlinePencilSquare />
                  </button>

                  <button
                    type="button"
                    style={styles.actionButton("#f72d73", "#ffe4ef")}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTransaction(item.id);
                    }}
                  >
                    <HiOutlineTrash />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default HistoryList;