import {
  HiOutlineBolt,
  HiOutlineWifi,
  HiOutlineShoppingCart,
  HiOutlineAcademicCap,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineBriefcase,
  HiOutlineHome,
  HiOutlineBanknotes,
  HiOutlineHeart,
  HiOutlineTruck,
  HiOutlineFilm,
  HiOutlineCalendarDays,
} from "react-icons/hi2";

function ScheduleList({ schedules, formatDate, onEdit, onDelete }) {
  const getScheduleIcon = (category, type) => {
    const categoryName =
      typeof category === "string"
        ? category
        : category?.name ||
          category?.category_name ||
          category?.title ||
          category?.nama ||
          "lainnya";

    const name = String(categoryName).toLowerCase();

    const iconMap = {
      gaji: {
        icon: <HiOutlineBanknotes />,
        bg: "#e4fbf5",
        color: "#22b693",
      },
      tagihan: {
        icon: <HiOutlineBolt />,
        bg: "#ffe4ef",
        color: "#f72d73",
      },
      internet: {
        icon: <HiOutlineWifi />,
        bg: "#ebe4fb",
        color: "#7b5ce6",
      },
      belanja: {
        icon: <HiOutlineShoppingCart />,
        bg: "#fff1d9",
        color: "#f2b534",
      },
      pendidikan: {
        icon: <HiOutlineAcademicCap />,
        bg: "#dff1ef",
        color: "#22b693",
      },
      rumah: {
        icon: <HiOutlineHome />,
        bg: "#fff3dc",
        color: "#f2b534",
      },
      kerja: {
        icon: <HiOutlineBriefcase />,
        bg: "#edf3ff",
        color: "#4f7cff",
      },
      kesehatan: {
        icon: <HiOutlineHeart />,
        bg: "#ffe8ee",
        color: "#ff4d6d",
      },
      transportasi: {
        icon: <HiOutlineTruck />,
        bg: "#e8f1ff",
        color: "#5b8def",
      },
      hiburan: {
        icon: <HiOutlineFilm />,
        bg: "#f3e8ff",
        color: "#9b5de5",
      },
    };

    return (
      iconMap[name] || {
        icon:
          type === "pemasukan" ? (
            <HiOutlineBanknotes />
          ) : (
            <HiOutlineCalendarDays />
          ),
        bg: type === "pemasukan" ? "#e4fbf5" : "#f4f1ff",
        color: type === "pemasukan" ? "#22b693" : "#7b5ce6",
      }
    );
  };

  const getTypeStyle = (type) => {
    if (type === "pemasukan") {
      return {
        label: "Pemasukan",
        bg: "#e4fbf5",
        color: "#22b693",
      };
    }

    return {
      label: "Pengeluaran",
      bg: "#ffe4ef",
      color: "#f72d73",
    };
  };

  const getStatusStyle = (status) => {
    if (status === "Selesai") {
      return {
        bg: "#e4fbf5",
        color: "#22b693",
      };
    }

    if (status === "Mendatang") {
      return {
        bg: "#fff1d9",
        color: "#f2b534",
      };
    }

    return {
      bg: "#ebe4fb",
      color: "#7b5ce6",
    };
  };

  const styles = {
    wrap: {
      backgroundColor: "#ffffff",
      borderRadius: "26px",
      boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
      overflow: "hidden",
      border: "1px solid #f3f4f6",
    },
    header: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1.2fr 1fr 1fr 110px",
      padding: "18px 24px",
      fontSize: "14px",
      color: "#8b90a1",
      fontWeight: 700,
      borderBottom: "1px solid #f1f1f4",
      backgroundColor: "#fcfcfd",
    },
    row: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1.2fr 1fr 1fr 110px",
      padding: "20px 24px",
      alignItems: "center",
      borderBottom: "1px solid #f5f5f7",
      gap: "10px",
      transition: "all 0.2s ease",
    },
    firstCol: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
    },
    iconBox: (bg, color) => ({
      width: "54px",
      height: "54px",
      borderRadius: "18px",
      background: `linear-gradient(135deg, ${bg}, #ffffff)`,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "25px",
      flexShrink: 0,
      boxShadow: "0 8px 18px rgba(0,0,0,0.05)",
    }),
    textWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    title: {
      fontSize: "16px",
      fontWeight: 800,
      color: "#1f2937",
    },
    subtitle: {
      fontSize: "13px",
      color: "#8b90a1",
      fontWeight: 500,
    },
    chip: (bg, color) => ({
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "fit-content",
      padding: "8px 14px",
      borderRadius: "999px",
      backgroundColor: bg,
      color,
      fontSize: "13px",
      fontWeight: 700,
    }),
    timeWrap: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      color: "#1f2937",
      fontWeight: 600,
      fontSize: "14px",
    },
    frequency: {
      color: "#1f2937",
      fontWeight: 600,
      fontSize: "14px",
    },
    actions: {
      display: "flex",
      gap: "10px",
      justifyContent: "flex-end",
    },
    actionBtn: (color, bg) => ({
      width: "42px",
      height: "42px",
      borderRadius: "14px",
      border: "none",
      background: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      cursor: "pointer",
      transition: "0.2s ease",
    }),
    empty: {
      padding: "34px",
      textAlign: "center",
      color: "#8b90a1",
      fontSize: "15px",
      fontWeight: 600,
    },
  };

  return (
    <div style={styles.wrap}>
      <div style={styles.header}>
        <div>Nama Jadwal</div>
        <div>Tipe</div>
        <div>Waktu</div>
        <div>Frekuensi</div>
        <div>Status</div>
        <div style={{ textAlign: "right" }}>Aksi</div>
      </div>

      {!Array.isArray(schedules) || schedules.length === 0 ? (
        <div style={styles.empty}>Belum ada jadwal keuangan.</div>
      ) : (
        schedules.map((item) => {
          const iconData = getScheduleIcon(item.category, item.type);
          const typeData = getTypeStyle(item.type);
          const statusData = getStatusStyle(item.status);

          return (
            <div key={item.id} style={styles.row}>
              <div style={styles.firstCol}>
                <div style={styles.iconBox(iconData.bg, iconData.color)}>
                  {iconData.icon}
                </div>

                <div style={styles.textWrap}>
                  <div style={styles.title}>
                    {item.title || "Jadwal Keuangan"}
                  </div>

                  <div style={styles.subtitle}>
                    {item.subtitle ||
                      item.description ||
                      item.notes ||
                      "Tidak ada deskripsi"}
                  </div>
                </div>
              </div>

              <div>
                <div style={styles.chip(typeData.bg, typeData.color)}>
                  {typeData.label}
                </div>
              </div>

              <div style={styles.timeWrap}>
                <span>{item?.date ? formatDate(item.date) : "-"}</span>
                <span>{item?.time || "-"}</span>
              </div>

              <div style={styles.frequency}>{item?.frequency || "-"}</div>

              <div>
                <div style={styles.chip(statusData.bg, statusData.color)}>
                  {item?.status || "Aktif"}
                </div>
              </div>

              <div style={styles.actions}>
                <button
                  type="button"
                  style={styles.actionBtn("#7b5ce6", "#f4f1ff")}
                  onClick={() => onEdit(item)}
                >
                  <HiOutlinePencilSquare />
                </button>

                <button
                  type="button"
                  style={styles.actionBtn("#f72d73", "#fff0f5")}
                  onClick={() => onDelete(item.id)}
                >
                  <HiOutlineTrash />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default ScheduleList;