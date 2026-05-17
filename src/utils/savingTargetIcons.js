import {
  FaBullseye,
  FaCar,
  FaLaptop,
  FaPlane,
  FaHome,
  FaGamepad,
  FaMobileAlt,
  FaWallet,
  FaGift,
  FaGraduationCap,
  FaBriefcase,
  FaHeart,
} from "react-icons/fa";

export const savingTargetIcons = [
  {
    key: "target",
    label: "Target",
    Icon: FaBullseye,
  },
  {
    key: "car",
    label: "Mobil",
    Icon: FaCar,
  },
  {
    key: "laptop",
    label: "Laptop",
    Icon: FaLaptop,
  },
  {
    key: "plane",
    label: "Liburan",
    Icon: FaPlane,
  },
  {
    key: "home",
    label: "Rumah",
    Icon: FaHome,
  },
  {
    key: "game",
    label: "Game",
    Icon: FaGamepad,
  },
  {
    key: "phone",
    label: "HP",
    Icon: FaMobileAlt,
  },
  {
    key: "wallet",
    label: "Dompet",
    Icon: FaWallet,
  },
  {
    key: "gift",
    label: "Hadiah",
    Icon: FaGift,
  },
  {
    key: "education",
    label: "Pendidikan",
    Icon: FaGraduationCap,
  },
  {
    key: "work",
    label: "Kerja",
    Icon: FaBriefcase,
  },
  {
    key: "health",
    label: "Kesehatan",
    Icon: FaHeart,
  },
];

export const getSavingTargetIcon = (key) => {
  return savingTargetIcons.find((item) => item.key === key) || savingTargetIcons[0];
};