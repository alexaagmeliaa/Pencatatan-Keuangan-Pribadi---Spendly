/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Banner from "../features/dashboard/Banner";
import SavingSummaryCards from "../features/savings/SavingSummaryCards";
import SavingTargetList from "../features/savings/SavingTargetList";
import SavingTipsCard from "../features/savings/SavingTipsCard";
import SavingTargetModal from "../features/savings/SavingTargetModal";
import AddSavingAmountModal from "../features/savings/AddSavingAmountModal";
import SavingHistoryModal from "../features/savings/SavingHistoryModal";
import DeleteConfirmModal from "../components/ui/DeleteConfirmModal";
import Toast from "../components/ui/Toast";
import LoadingScreen from "../components/ui/LoadingScreen";

import API from "../api/api";

import { savingTargetIcons } from "../utils/savingTargetIcons";

import {
  HiOutlinePlus,
  HiOutlineArrowLeft,
} from "react-icons/hi2";

const getSavingIcon = (iconName) => {
  const found = savingTargetIcons.find(
    (item) => item.key === iconName
  );

  return found ? found.key : "target";
};

function TargetTabungan() {
  const navigate = useNavigate();

  const [targets, setTargets] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState(null);
  const [selectedSavingTarget, setSelectedSavingTarget] =
    useState(null);
  const [historyTarget, setHistoryTarget] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [toastData, setToastData] = useState({
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToastData({ message, type });

    setTimeout(() => {
      setToastData({
        message: "",
        type: "success",
      });
    }, 2500);
  };

  useEffect(() => {
    fetchTargets();
  }, [""]);

  const getNumber = (value) => {
    const number = Number(value || 0);
    return Number.isNaN(number) ? 0 : number;
  };

  const getText = (...values) => {
    return values.find(
      (value) =>
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
    );
  };

  const fetchTargets = async () => {
    try {
      setLoading(true);

      const res = await API.get("/saving-targets");

      const data =
        res.data?.data?.data ||
        res.data?.data ||
        [];

      const mapped = Array.isArray(data)
        ? data.map((item) => ({
            id: item.id,

            title:
              getText(item.name, item.title) ||
              "Target Tabungan",

            name:
              getText(item.name, item.title) ||
              "Target Tabungan",

            icon: getSavingIcon(item.icon),

            savedAmount: getNumber(
              item.saved_amount || item.savedAmount
            ),

            targetAmount: getNumber(
              item.target_amount || item.targetAmount
            ),

            monthlySaving: getNumber(
  item.monthly_saving ||
    item.monthlySaving ||
    item.monthly ||
    item.monthly_amount ||
    item.per_month ||
    item.perMonth ||
    item.saving_per_month
),

            targetDate:
              getText(
                item.deadline,
                item.target_date,
                item.targetDate
              ) || "",

            deadline:
              getText(
                item.deadline,
                item.target_date,
                item.targetDate
              ) || "",

            accent:
              item.color ||
              item.accent ||
              "#7b5ce6",

            color:
              item.color ||
              item.accent ||
              "#7b5ce6",

            thumbBg:
              item.thumb_bg ||
              item.thumbBg ||
              "#ebe4fb",
          }))
        : [];

      setTargets(mapped);
      setLoading(false);
    } catch (err) {
      console.log(err);

      setLoading(false);

      showToast(
        ("Gagal memuat target tabungan"),
        "error"
      );
    }
  };

  const handleBack = () => navigate(-1);

  const handleOpenAdd = () => {
    setEditingTarget(null);
    setIsModalOpen(true);
  };

  const handleEdit = (target) => {
    setEditingTarget(target);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteTargetId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;

    try {
      await API.delete(
        `/saving-targets/${deleteTargetId}`
      );

      await fetchTargets();

      setDeleteTargetId(null);

      showToast(
        ("Target tabungan berhasil dihapus")
      );
    } catch (err) {
      console.log(err);

      showToast(
        err.response?.data?.message ||
          ("Gagal menghapus target tabungan"),
        "error"
      );
    }
  };

  const handleSubmitTarget = async (data) => {
    try {
      const payload = {
        name: data.name || data.title,

        icon: getSavingIcon(data.icon),

        saved_amount: getNumber(
          data.saved_amount ||
            data.savedAmount
        ),

        target_amount: getNumber(
          data.target_amount ||
            data.targetAmount
        ),

        monthly_saving: getNumber(
          data.monthly_saving ||
            data.monthlySaving
        ),

        deadline:
          data.deadline ||
          data.target_date ||
          data.targetDate,

        color:
          data.color ||
          data.accent ||
          "#7b5ce6",
      };

      if (editingTarget) {
        await API.put(
          `/saving-targets/${editingTarget.id}`,
          payload
        );

        showToast(
          ("Target tabungan berhasil diperbarui")
        );
      } else {
        await API.post(
          "/saving-targets",
          payload
        );

        showToast(
          ("Target tabungan berhasil disimpan")
        );
      }

      await fetchTargets();

      setIsModalOpen(false);
      setEditingTarget(null);
    } catch (err) {
      console.log(err);

      showToast(
        err.response?.data?.message ||
          ("Gagal menyimpan target tabungan"),
        "error"
      );
    }
  };

  const handleAddSaving = (target) => {
    setSelectedSavingTarget(target);
  };

  const handleShowHistory = (target) => {
    setHistoryTarget(target);
  };

  const handleSubmitSaving = async ({
    amount,
    date,
  }) => {
    try {
      await API.post(
        `/saving-targets/${selectedSavingTarget.id}/add`,
        {
          amount,
          date,
        }
      );

      await fetchTargets();

      setSelectedSavingTarget(null);

      showToast(
        ("Tabungan berhasil ditambahkan")
      );
    } catch (err) {
      console.log(err);

      showToast(
        err.response?.data?.message ||
          ("Gagal menyimpan tabungan"),
        "error"
      );
    }
  };

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num || 0);

  const formatDate = (date) => {
    if (!date) return "-";

    const cleanDate = String(date).split("T")[0];
    const [y, m, d] = cleanDate.split("-");

    if (!y || !m || !d) return "-";

    return `${d}/${m}/${y}`;
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f7f8fc",
      padding: "20px",
    },

    container: {
      maxWidth: "2000px",
      margin: "0 auto",
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      padding: "32px",
      boxShadow:
        "0 20px 50px rgba(31,43,61,0.08)",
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
      cursor: "pointer",
      fontSize: "22px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#1f2b3d",
    },

    title: {
      fontSize: "28px",
      fontWeight: 900,
      color: "#172033",
    },

    subtitle: {
      color: "#6f7485",
      marginTop: "4px",
      fontWeight: 600,
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: "20px",
      marginBottom: "24px",
    },

    sectionTitle: {
      fontSize: "22px",
      fontWeight: 800,
      color: "#172033",
    },

    addBtn: {
      background: "#f72d73",
      color: "#fff",
      border: "none",
      padding: "12px 18px",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: "15px",
      boxShadow:
        "0 10px 18px rgba(247,45,115,0.18)",
    },
  };

  if (loading) {
  return <LoadingScreen text="Menunggu..." />;
}

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.headerTop}>
          <button
            type="button"
            onClick={handleBack}
            style={styles.backButton}
          >
            <HiOutlineArrowLeft />
          </button>

          <div>
            <div style={styles.title}>
              {("Target Tabungan")}
            </div>

            <div style={styles.subtitle}>
              {(
                "Kelola dan capai target keuanganmu"
              )}
            </div>
          </div>
        </div>

        <Banner />

        <div style={styles.header}>
          <div style={styles.sectionTitle}>
            {("Daftar Target")}
          </div>

          <button
            type="button"
            style={styles.addBtn}
            onClick={handleOpenAdd}
          >
            <HiOutlinePlus />
            {("Tambah")}
          </button>
        </div>

        <SavingSummaryCards
          targets={targets}
          formatRupiah={formatRupiah}
        />

        <SavingTargetList
          targets={targets}
          formatRupiah={formatRupiah}
          formatDate={formatDate}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddSaving={handleAddSaving}
          onShowHistory={handleShowHistory}
        />

        <SavingTipsCard />
      </div>

      <SavingTargetModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTarget(null);
        }}
        onSubmit={handleSubmitTarget}
        editData={editingTarget}
      />

      <AddSavingAmountModal
        isOpen={
          selectedSavingTarget !== null
        }
        onClose={() =>
          setSelectedSavingTarget(null)
        }
        onSubmit={handleSubmitSaving}
        target={selectedSavingTarget}
      />

      <SavingHistoryModal
        isOpen={historyTarget !== null}
        onClose={() =>
          setHistoryTarget(null)
        }
        target={historyTarget}
      />

      <DeleteConfirmModal
        isOpen={deleteTargetId !== null}
        title={("Hapus Target Tabungan")}
        message={(
          "Yakin ingin menghapus target tabungan ini?"
        )}
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast
        message={toastData.message}
        type={toastData.type}
      />
    </div>
  );
}

export default TargetTabungan;