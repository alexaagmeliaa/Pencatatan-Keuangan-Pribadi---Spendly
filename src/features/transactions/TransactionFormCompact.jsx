import { useState, useEffect } from "react";
import {
  HiOutlineXMark,
  HiOutlineChevronDown,
  HiOutlinePlus,
} from "react-icons/hi2";
import API from "../../api/api";

const getTodayDate = () => new Date().toISOString().split("T")[0];

const formatRupiahInput = (value) => {
  const numberOnly = value.replace(/\D/g, "");
  if (!numberOnly) return "";
  return new Intl.NumberFormat("id-ID").format(Number(numberOnly));
};

const parseRupiahInput = (value) => Number(value.replace(/\D/g, ""));

function TransactionFormCompact({ onClose, onSuccess, editData }) {
  const [type, setType] = useState(editData?.type || "pemasukan");
  const [amount, setAmount] = useState(
    editData?.amount ? formatRupiahInput(String(editData.amount)) : ""
  );
  const [category, setCategory] = useState(editData?.category || "");
  const [date, setDate] = useState(editData?.date || getTodayDate());
  const [notes, setNotes] = useState(
    editData?.notes || editData?.description || ""
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);
      try {
        const res = await API.get("/categories", { params: { type } });
        const data = res.data?.data || [];
        setCategoryOptions(data.map((c) => c.name));
      } catch (err) {
        console.log("Failed to fetch categories", err);
        setCategoryOptions([]);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, [type]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parsedAmount = parseRupiahInput(amount);
    const cleanNotes = notes.trim();
    const newErrors = {};

    if (!parsedAmount || parsedAmount <= 0) {
      newErrors.amount = "Jumlah harus lebih dari 0";
    }

    if (!category) {
      newErrors.category = "Kategori wajib dipilih";
    }

    if (!date) {
      newErrors.date = "Tanggal wajib diisi";
    }

    if (!cleanNotes) {
      newErrors.notes = "Deskripsi wajib diisi";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const transactionData = {
      type,
      date,
      amount: parsedAmount,
      category,
      description: cleanNotes,
      notes: cleanNotes,
    };

    setLoading(true);

    try {
      if (editData) {
        await API.put(`/transactions/${editData.id}`, transactionData);
      } else {
        await API.post("/transactions", transactionData);
      }

      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Gagal menyimpan transaksi");
    } finally {
      setLoading(false);
    }
  };

  const errorText = {
    color: "#dc2626",
    fontSize: "12px",
    fontWeight: 600,
    marginTop: "-6px",
    marginBottom: "10px",
  };

  const styles = {
    modalCard: {
      width: "100%",
      maxWidth: "520px",
      backgroundColor: "#ffffff",
      borderRadius: "20px",
      padding: "22px",
      boxShadow: "0 20px 40px rgba(20, 18, 80, 0.18)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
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
    },
    closeBtn: {
      border: "none",
      background: "transparent",
      fontSize: "26px",
      cursor: "pointer",
    },
    typeTabs: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      backgroundColor: "#f6f7fb",
      borderRadius: "12px",
      marginBottom: "18px",
      overflow: "hidden",
      border: "1px solid #ececf4",
    },
    typeTab: (active, tabType) => ({
      border: "none",
      padding: "14px",
      fontWeight: 700,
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
    input: {
      width: "100%",
      height: "48px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "0 14px",
      marginBottom: "12px",
      boxSizing: "border-box",
      outline: "none",
      fontSize: "15px",
      color: "#1f2b3d",
    },
    selectRow: {
      display: "grid",
      gridTemplateColumns: "1fr 46px",
      gap: "10px",
      marginBottom: "12px",
    },
    selectWrap: {
      position: "relative",
    },
    select: {
      width: "100%",
      height: "48px",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "0 40px 0 14px",
      boxSizing: "border-box",
      appearance: "none",
      outline: "none",
      fontSize: "15px",
      color: "#1f2b3d",
      backgroundColor: "#ffffff",
    },
    chevron: {
      position: "absolute",
      right: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#7b8190",
      fontSize: "20px",
      pointerEvents: "none",
      display: "flex",
    },
    addBtn: {
      border: "none",
      borderRadius: "12px",
      backgroundColor: "#6f5cff",
      color: "#fff",
      fontSize: "22px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    textarea: {
      width: "100%",
      borderRadius: "12px",
      border: "1px solid #e8e8f0",
      padding: "12px",
      minHeight: "80px",
      marginBottom: "16px",
      boxSizing: "border-box",
      resize: "none",
      outline: "none",
      fontFamily: "Arial, sans-serif",
      fontSize: "15px",
      color: "#1f2b3d",
    },
    saveBtn: {
      width: "100%",
      height: "50px",
      borderRadius: "14px",
      border: "none",
      background: loading
        ? "#9ca3af"
        : "linear-gradient(90deg, #6f5cff 0%, #5a4df0 100%)",
      color: "#fff",
      fontWeight: 800,
      fontSize: "16px",
      cursor: loading ? "not-allowed" : "pointer",
      boxShadow: "0 10px 18px rgba(90,77,240,0.18)",
    },
  };

  return (
    <div style={styles.modalCard}>
      <div style={styles.header}>
        <div>
          <div style={styles.title}>
            {editData ? "Edit Transaksi" : "Tambah Transaksi"}
          </div>
          <div style={styles.subtitle}>
            {editData
              ? "Ubah data transaksi kamu"
              : "Catat pemasukan atau pengeluaranmu"}
          </div>
        </div>

        <button type="button" onClick={onClose} style={styles.closeBtn}>
          <HiOutlineXMark />
        </button>
      </div>

      <div style={styles.typeTabs}>
        <button
          type="button"
          style={styles.typeTab(type === "pemasukan", "pemasukan")}
          onClick={() => {
            setType("pemasukan");
            setCategory("");
            setErrors({});
          }}
        >
          ↓ Pemasukan
        </button>

        <button
          type="button"
          style={styles.typeTab(type === "pengeluaran", "pengeluaran")}
          onClick={() => {
            setType("pengeluaran");
            setCategory("");
            setErrors({});
          }}
        >
          ↑ Pengeluaran
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Rp 0"
          value={amount}
          onChange={(e) => {
            setAmount(formatRupiahInput(e.target.value));
            setErrors((prev) => ({ ...prev, amount: "" }));
          }}
          style={{
            ...styles.input,
            borderColor: errors.amount ? "#dc2626" : "#e8e8f0",
          }}
        />
        {errors.amount && <div style={errorText}>{errors.amount}</div>}

        <div style={styles.selectRow}>
          <div>
            <div style={styles.selectWrap}>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setErrors((prev) => ({ ...prev, category: "" }));
                }}
                disabled={loadingCategories}
                style={{
                  ...styles.select,
                  borderColor: errors.category ? "#dc2626" : "#e8e8f0",
                }}
              >
                <option value="">
                  {loadingCategories ? "Memuat kategori..." : "Pilih kategori"}
                </option>
                {categoryOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <div style={styles.chevron}>
                <HiOutlineChevronDown />
              </div>
            </div>
          </div>

          <button type="button" style={styles.addBtn}>
            <HiOutlinePlus />
          </button>
        </div>
        {errors.category && <div style={errorText}>{errors.category}</div>}

        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setErrors((prev) => ({ ...prev, date: "" }));
          }}
          style={{
            ...styles.input,
            borderColor: errors.date ? "#dc2626" : "#e8e8f0",
          }}
        />
        {errors.date && <div style={errorText}>{errors.date}</div>}

        <textarea
          placeholder="Tulis deskripsi, contoh: bensin"
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            setErrors((prev) => ({ ...prev, notes: "" }));
          }}
          style={{
            ...styles.textarea,
            borderColor: errors.notes ? "#dc2626" : "#e8e8f0",
          }}
        />
        {errors.notes && <div style={errorText}>{errors.notes}</div>}

        <button type="submit" style={styles.saveBtn} disabled={loading}>
          {loading
            ? "Menyimpan..."
            : editData
            ? "Simpan Perubahan"
            : "Simpan Transaksi"}
        </button>
      </form>
    </div>
  );
}

export default TransactionFormCompact;