export const translations = {
  "Bahasa Indonesia": {
    home: "Home",
    analysis: "Analisis",
    more: "Lainnya",
    history: "Riwayat",
    logout: "Logout",
    total: "Total",
    income: "Pemasukan",
    expense: "Pengeluaran",
    savingTarget: "Target Tabungan",
    financialSchedule: "Jadwal Keuangan",
    settings: "Pengaturan Umum",
  },
  English: {
    home: "Home",
    analysis: "Analysis",
    more: "More",
    history: "History",
    logout: "Logout",
    total: "Total",
    income: "Income",
    expense: "Expense",
    savingTarget: "Saving Target",
    financialSchedule: "Financial Schedule",
    settings: "General Settings",
  },
};

export function t(key) {
  const saved = localStorage.getItem("general_settings");
  const settings = saved ? JSON.parse(saved) : {};
  const language = settings.language || "Bahasa Indonesia";

  return translations[language]?.[key] || translations["Bahasa Indonesia"][key] || key;
}