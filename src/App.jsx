import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import AddIncome from "./pages/AddIncome";
import TargetTabungan from "./pages/TargetTabungan";
import JadwalKeuangan from "./pages/JadwalKeuangan";
import Analisis from "./pages/Analisis";
import Lainnya from "./pages/Lainnya";
import Riwayat from "./pages/Riwayat";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reset from "./pages/Reset";
import Landing from "./pages/Landing";
import ProtectedRoute from "./components/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { fetchCurrencyRates } from "./utils/formatMoney";

function App() {
  useEffect(() => {
  fetchCurrencyRates();
}, []);

  return (
    <>
      <ToastContainer />
      <Routes>
        {/* PUBLIC */}
      <Route path="/landing" element={<Landing />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/reset" element={<Reset />} />

      {/* PROTECTED */}
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/add-transaction" element={<ProtectedRoute><AddExpense /></ProtectedRoute>} />
      <Route path="/add-expense" element={<ProtectedRoute><AddExpense /></ProtectedRoute>} />
      <Route path="/add-income" element={<ProtectedRoute><AddIncome /></ProtectedRoute>} />
      <Route path="/target-tabungan" element={<ProtectedRoute><TargetTabungan /></ProtectedRoute>} />
      <Route path="/jadwal-keuangan" element={<ProtectedRoute><JadwalKeuangan /></ProtectedRoute>} />
      <Route path="/analisis" element={<ProtectedRoute><Analisis /></ProtectedRoute>} />
      <Route path="/lainnya" element={<ProtectedRoute><Lainnya /></ProtectedRoute>} />
      <Route path="/riwayat" element={<ProtectedRoute><Riwayat /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;