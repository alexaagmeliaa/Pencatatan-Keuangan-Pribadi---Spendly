import { getGeneralSettings } from "./settingsStorage";

export const formatDate = (dateString) => {
  if (!dateString) return "-";

  const settings = getGeneralSettings();

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "-";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  switch (settings.dateFormat) {
    case "MM/DD/YYYY":
      return `${month}/${day}/${year}`;

    case "YYYY-MM-DD":
      return `${year}-${month}-${day}`;

    case "DD/MM/YYYY":
    default:
      return `${day}/${month}/${year}`;
  }
};