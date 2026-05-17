import { getGeneralSettings } from "./settingsStorage";

const DEFAULT_RATES = {
  IDR: 1,
  USD: 0.000061,
  EUR: 0.000057,
  GBP: 0.000049,
  JPY: 0.0096,
  SGD: 0.000082,
  MYR: 0.00029,
  AUD: 0.000093,
  CNY: 0.00044,
  KRW: 0.084,
  THB: 0.0022,
};

const getCurrencyCode = () => {
  const settings = getGeneralSettings();
  return settings.currency?.split(" ")[0] || "IDR";
};

const getNumberLocale = () => {
  const settings = getGeneralSettings();

  if (settings.numberFormat === "1,234,567 (Koma)") {
    return "en-US";
  }

  return "id-ID";
};

const getSavedRates = () => {
  try {
    const saved = localStorage.getItem("currency_rates");

    if (!saved) return DEFAULT_RATES;

    return {
      ...DEFAULT_RATES,
      ...JSON.parse(saved),
    };
  } catch {
    return DEFAULT_RATES;
  }
};

export const fetchCurrencyRates = async () => {
  try {
    const response = await fetch(
      "https://api.frankfurter.app/latest?from=IDR&to=USD,EUR,GBP,JPY,SGD,MYR,AUD,CNY,KRW,THB"
    );

    if (!response.ok) {
      localStorage.setItem("currency_rates", JSON.stringify(DEFAULT_RATES));
      return;
    }

    const data = await response.json();

    const rates = {
  IDR: 1,
  USD: data.rates?.USD || DEFAULT_RATES.USD,
  EUR: data.rates?.EUR || DEFAULT_RATES.EUR,
  GBP: data.rates?.GBP || DEFAULT_RATES.GBP,
  JPY: data.rates?.JPY || DEFAULT_RATES.JPY,
  SGD: data.rates?.SGD || DEFAULT_RATES.SGD,
  MYR: data.rates?.MYR || DEFAULT_RATES.MYR,
  AUD: data.rates?.AUD || DEFAULT_RATES.AUD,
  CNY: data.rates?.CNY || DEFAULT_RATES.CNY,
  KRW: data.rates?.KRW || DEFAULT_RATES.KRW,
  THB: data.rates?.THB || DEFAULT_RATES.THB,
};

    localStorage.setItem("currency_rates", JSON.stringify(rates));
    localStorage.setItem("currency_rates_updated_at", new Date().toISOString());

    window.dispatchEvent(new Event("spendly-settings-updated"));
  } catch {
    localStorage.setItem("currency_rates", JSON.stringify(DEFAULT_RATES));
  }
};

export const formatMoney = (amount) => {
  const currency = getCurrencyCode();
  const locale = getNumberLocale();
  const rates = getSavedRates();

  const originalAmount = Number(amount || 0);
  const convertedAmount = originalAmount * (rates[currency] || 1);

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  }).format(convertedAmount);
};