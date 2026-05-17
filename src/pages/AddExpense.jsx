import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TransactionForm from "../features/transactions/TransactionForm";
import API from "../api/api";

const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

function AddExpense() {
  const navigate = useNavigate();

  const [date, setDate] = useState(getTodayDate());
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [categoryOptions, setCategoryOptions] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/categories", { params: { type: "pengeluaran" } });
        const data = res.data?.data || [];
        setCategoryOptions(data.map((c) => c.name));
      } catch (err) {
        console.log("Failed to fetch categories", err);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !category || !description) {
      alert("Mohon lengkapi data transaksi terlebih dahulu");
      return;
    }

    setLoading(true);

    try {
      await API.post("/transactions", {
        type: "pengeluaran",
        date,
        amount: Number(amount),
        category,
        description,
        notes,
      });

      alert("Pengeluaran berhasil disimpan");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Gagal menyimpan pengeluaran");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TransactionForm
      activeType="pengeluaran"
      date={date}
      setDate={setDate}
      amount={amount}
      setAmount={setAmount}
      category={category}
      setCategory={setCategory}
      description={description}
      setDescription={setDescription}
      notes={notes}
      setNotes={setNotes}
      categoryOptions={categoryOptions}
      handleSubmit={handleSubmit}
      loading={loading}
    />
  );
}

export default AddExpense;