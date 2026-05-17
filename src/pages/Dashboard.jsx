import { useEffect, useMemo, useState } from "react";
import { formatMoney } from "../utils/formatMoney";
import API from "../api/api";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import Banner from "../features/dashboard/Banner";
import SummaryCard from "../components/ui/SummaryCard";
import FeatureRow from "../components/ui/FeatureRow";
import HistoryList from "../features/history/HistoryList";
import DateFilterModal from "../features/history/DateFilterModal";
import TransactionModal from "../features/transactions/TransactionModal";
import Toast from "../components/ui/Toast";
import DeleteConfirmModal from "../components/ui/DeleteConfirmModal";
import LoadingScreen from "../components/ui/LoadingScreen";

import {
  HiOutlineShoppingBag,
  HiOutlineBriefcase,
  HiOutlineHome,
  HiOutlineWallet,
  HiOutlineGift,
  HiOutlineTruck,
  HiOutlineBolt,
  HiOutlineFilm,
  HiOutlineBanknotes,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";

import { LuCoffee, LuUtensils } from "react-icons/lu";
import * as HiIcons from "react-icons/hi2";
import * as LuIcons from "react-icons/lu";

const IconPicker = ({ iconName }) => {
  const IconComp = HiIcons[iconName] || LuIcons[iconName] || HiIcons.HiOutlineWallet;
  return <IconComp />;
};

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("home");
  const [dateFilter, setDateFilter] = useState("thisMonth");
  const [filterLabel, setFilterLabel] = useState("Bulan ini");
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [rangeStart, setRangeStart] = useState("2026-04-01");
  const [rangeEnd, setRangeEnd] = useState("2026-04-30");

  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [settingsVersion, setSettingsVersion] = useState(0);
  const [loading, setLoading] = useState(true);

  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);

  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type });

    setTimeout(() => {
      setToast({ message: "", type: "success" });
    }, 2500);
  };

  const fetchSummary = async () => {
    try {
      const today = new Date();
      let params = {};

      if (dateFilter === "thisMonth") {
        params = { month: today.getMonth() + 1, year: today.getFullYear() };
      } else if (dateFilter.startsWith("month-")) {
        const [, year, month] = dateFilter.split("-");
        params = { month: Number(month), year: Number(year) };
      } else if (dateFilter === "range") {
        params = { date_from: rangeStart, date_to: rangeEnd };
      }

      const res = await API.get("/transactions/summary", { params });
      const data = res.data?.data || {};

      setTotalIncome(data.total_income || 0);
      setTotalExpense(data.total_expense || 0);
      setTotalBalance(data.balance || 0);
    } catch (err) {
      console.log(err);
    }
  };

  const refreshTransactions = async () => {
    try {
      setLoading(true);

      const res = await API.get("/transactions", {
        params: { per_page: 100 },
      });

      const items = res.data?.data?.items || res.data?.data || [];

      const normalizedData = items.map((item) => ({
        id: item.id,
        type: item.type,
        amount: Number(item.amount || 0),
        date: item.date,
        category: item.category?.name || item.category || "Lainnya",
        category_obj: item.category,
        description: item.description || item.notes || "",
        notes: item.notes || item.description || "",
      }));

      setTransactions(normalizedData);

      await fetchSummary();
    } catch (err) {
      console.log(err);
      showToast("Gagal mengambil data transaksi", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, [dateFilter, rangeStart, rangeEnd]);

  useEffect(() => {
    refreshTransactions();
  }, []);

  useEffect(() => {
    const handleSettingsUpdate = () => {
      setSettingsVersion((prev) => prev + 1);
      setFilterLabel((prev) => {
        if (prev === "Bulan ini" || prev === "This Month") return "Bulan ini";
        return prev;
      });
    };

    window.addEventListener("spendly-settings-updated", handleSettingsUpdate);

    return () => {
      window.removeEventListener("spendly-settings-updated", handleSettingsUpdate);
    };
  }, []);

  settingsVersion;

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsTransactionModalOpen(true);
  };

  const handleDeleteTransaction = (id) => {
    setDeleteId(id);
  };

  const confirmDeleteTransaction = async () => {
    if (!deleteId) return;

    try {
      await API.delete(`/transactions/${deleteId}`);
      await refreshTransactions();

      setDeleteId(null);
      showToast("Transaksi berhasil dihapus", "success");
    } catch (err) {
      console.log(err);
      showToast("Gagal menghapus transaksi", "error");
    }
  };

  const closeDeleteModal = () => {
    setDeleteId(null);
  };

  const handleCloseModal = () => {
    setEditingTransaction(null);
    setIsTransactionModalOpen(false);
  };

  const handleTransactionSuccess = async () => {
    await refreshTransactions();

    if (editingTransaction) {
      showToast("Transaksi berhasil diperbarui", "success");
    } else {
      showToast("Transaksi berhasil disimpan", "success");
    }

    handleCloseModal();
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return "-";

    const [y, m, d] = dateString.split("-");
    return `${d}/${m}/${y}`;
  };

  const getStartOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1);

  const getEndOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);

  const applyQuickFilter = (value, label) => {
    setDateFilter(value);
    setFilterLabel(label);
    setIsDateModalOpen(false);
  };

  const applyRangeFilter = () => {
    if (!rangeStart || !rangeEnd) return;

    const start = new Date(rangeStart);
    const end = new Date(rangeEnd);

    if (start > end) {
      showToast("Tanggal awal tidak boleh lebih besar", "error");
      return;
    }

    setDateFilter("range");
    setFilterLabel(
      `${formatDisplayDate(rangeStart)} - ${formatDisplayDate(rangeEnd)}`
    );
    setIsDateModalOpen(false);
  };

  const filteredTransactions = useMemo(() => {
    const today = new Date();

    return transactions.filter((item) => {
      const itemDate = new Date(item.date);

      if (dateFilter === "all") return true;

      if (dateFilter === "thisMonth") {
        const start = getStartOfMonth(today);
        const end = getEndOfMonth(today);
        return itemDate >= start && itemDate <= end;
      }

      if (dateFilter.startsWith("month-")) {
        const [, year, month] = dateFilter.split("-");
        const itemYear = itemDate.getFullYear();
        const itemMonth = itemDate.getMonth() + 1;

        return itemYear === Number(year) && itemMonth === Number(month);
      }

      if (dateFilter === "range") {
        const start = new Date(rangeStart);
        const end = new Date(rangeEnd);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        return itemDate >= start && itemDate <= end;
      }

      return true;
    });
  }, [transactions, dateFilter, rangeStart, rangeEnd]);

  const formatCurrency = (number) => {
    settingsVersion;
    return formatMoney(number);
  };

  const getHistoryIcon = (categoryStr = "", categoryObj = null) => {
    if (categoryObj && categoryObj.bg_color) {
      return {
        icon: <IconPicker iconName={categoryObj.icon} />,
        bg: categoryObj.bg_color,
        color: categoryObj.color || "#1f2b3d",
      };
    }

    const name = categoryStr.toLowerCase();

    const map = {
      belanja: {
        icon: <HiOutlineShoppingBag />,
        bg: "#dff4f8",
        color: "#4db5cf",
      },
      makan: {
        icon: <LuUtensils />,
        bg: "#fff1d9",
        color: "#f2b534",
      },
      nongki: {
        icon: <LuCoffee />,
        bg: "#e8e6ff",
        color: "#7b5ce6",
      },
      transport: {
        icon: <HiOutlineTruck />,
        bg: "#e0f7fa",
        color: "#00acc1",
      },
      tagihan: {
        icon: <HiOutlineBolt />,
        bg: "#ffe4ef",
        color: "#f72d73",
      },
      kebutuhan: {
        icon: <HiOutlineHome />,
        bg: "#fff3dc",
        color: "#f2b534",
      },
      hiburan: {
        icon: <HiOutlineFilm />,
        bg: "#f3e5f5",
        color: "#ab47bc",
      },
      gaji: {
        icon: <HiOutlineBanknotes />,
        bg: "#e4fbf5",
        color: "#22b693",
      },
      bonus: {
        icon: <HiOutlineCurrencyDollar />,
        bg: "#e7f5df",
        color: "#7dbb42",
      },
      freelance: {
        icon: <HiOutlineBriefcase />,
        bg: "#edf3ff",
        color: "#4f7cff",
      },
      hadiah: {
        icon: <HiOutlineGift />,
        bg: "#ffe4ef",
        color: "#f72d73",
      },
      "saldo awal": {
        icon: <HiOutlineWallet />,
        bg: "#ebe4fb",
        color: "#7b5ce6",
      },
    };

    return (
      map[name] || {
        icon: <HiOutlineWallet />,
        bg: "#ededed",
        color: "#888",
      }
    );
  };

  if (loading) {
    return <LoadingScreen text="Menunggu..." />;
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      <main style={{ flex: 1, overflowY: "auto", position: "relative" }}>
        <Topbar
          onOpenTransactionModal={() => {
            setEditingTransaction(null);
            setIsTransactionModalOpen(true);
          }}
        />

        <Banner />

        <div style={{ padding: "120px 24px 24px", position: "relative" }}>
          <SummaryCard
            filterLabel={filterLabel}
            setIsDateModalOpen={setIsDateModalOpen}
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            formatRupiah={formatCurrency}
          />

          <FeatureRow />

          <HistoryList
            filteredTransactions={filteredTransactions}
            getHistoryIcon={getHistoryIcon}
            formatDisplayDate={formatDisplayDate}
            formatRupiah={formatCurrency}
            onEditTransaction={handleEditTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        </div>
      </main>

      <TransactionModal
        isOpen={isTransactionModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleTransactionSuccess}
        editData={editingTransaction}
      />

      {isDateModalOpen && (
        <DateFilterModal
          isDateModalOpen={isDateModalOpen}
          setIsDateModalOpen={setIsDateModalOpen}
          applyQuickFilter={applyQuickFilter}
          rangeStart={rangeStart}
          setRangeStart={setRangeStart}
          rangeEnd={rangeEnd}
          setRangeEnd={setRangeEnd}
          applyRangeFilter={applyRangeFilter}
        />
      )}

      <DeleteConfirmModal
        isOpen={deleteId !== null}
        onClose={closeDeleteModal}
        onConfirm={confirmDeleteTransaction}
      />

      <Toast message={toast.message} type={toast.type} />
    </div>
  );
}

export default Dashboard;