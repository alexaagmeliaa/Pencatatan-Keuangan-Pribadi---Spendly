export const DEFAULT_SETTINGS = {
  currency: "IDR (Rp)",
  dateFormat: "DD/MM/YYYY",
  numberFormat: "1.234.567 (Titik)",
  showTips: true,
  confirmDelete: true,
};

export const getGeneralSettings = () => {
  try {
    const saved = localStorage.getItem("general_settings");

    if (!saved) return DEFAULT_SETTINGS;

    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(saved),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveGeneralSettings = (settings) => {
  localStorage.setItem(
    "general_settings",
    JSON.stringify(settings)
  );

  window.dispatchEvent(
    new Event("spendly-settings-updated")
  );
};