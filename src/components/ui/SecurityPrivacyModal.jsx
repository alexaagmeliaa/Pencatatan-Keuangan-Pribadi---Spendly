import { useState } from "react";
import {
  X,
  ShieldCheck,
  CloudOff,
  DatabaseBackup,
  RotateCcw,
  LockKeyhole,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

export default function SecurityPrivacyModal({ isOpen, onClose }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!isOpen) return null;

  const privacyItems = [
    {
      icon: <CloudOff size={30} />,
      title: "Data tidak dikirim ke server.",
      desc: "Semua informasi tetap di perangkat kamu dan tidak dikirim ke pihak mana pun.",
      points: [
        "Data transaksi tersimpan secara lokal.",
        "Tidak ada sinkronisasi otomatis ke cloud.",
        "Aplikasi tetap bisa digunakan secara offline.",
      ],
    },
    {
      icon: <DatabaseBackup size={30} />,
      title: "Backup data bisa kamu simpan sendiri.",
      desc: "Kamu bisa mengekspor dan menyimpan cadangan data kapan saja untuk berjaga-jaga.",
      points: [
        "Backup dilakukan secara manual.",
        "File backup bisa disimpan di perangkat kamu.",
        "Data bisa dipindahkan ke perangkat lain.",
      ],
    },
    {
      icon: <RotateCcw size={30} />,
      title: "Reset data akan menghapus semua data lokal.",
      desc: "Semua data di perangkat ini akan dihapus permanen dan tidak dapat dikembalikan.",
      points: [
        "Semua transaksi akan terhapus.",
        "Pengaturan aplikasi akan kembali ke awal.",
        "Lakukan backup sebelum reset data.",
      ],
    },
  ];

  return (
    <>
      <div className="sp-security-overlay">
        <div className="sp-security-modal">
          <button className="sp-security-close" onClick={onClose}>
            <X size={22} />
          </button>

          <div className="sp-security-header">
            <div className="sp-security-hero">
              <ShieldCheck size={54} />
            </div>

            <div>
              <h2>Keamanan & Privasi</h2>
              <p>
                Semua data kamu tersimpan secara lokal di browser perangkat ini.
              </p>
            </div>
          </div>

          <div className="sp-security-list">
            {privacyItems.map((item, index) => (
              <div
                className={`sp-security-card ${
                  openIndex === index ? "active" : ""
                }`}
                key={item.title}
              >
                <button
                  className="sp-security-card-head"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <div className="sp-security-icon">{item.icon}</div>

                  <div className="sp-security-text">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>

                  <div className="sp-security-actions">
                    <CheckCircle2 size={22} />
                    <ChevronDown size={22} />
                  </div>
                </button>

                {openIndex === index && (
                  <div className="sp-security-dropdown">
                    {item.points.map((point) => (
                      <div className="sp-security-point" key={point}>
                        <CheckCircle2 size={16} />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="sp-security-footer">
            <div className="sp-security-footer-info">
              <div>
                <LockKeyhole size={22} />
              </div>

              <p>
                Privasi kamu adalah prioritas kami.
                <br />
                Spendly bekerja <strong>100% offline</strong> di perangkat kamu.
              </p>
            </div>

            <button className="sp-security-button" onClick={onClose}>
              Tutup
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .sp-security-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(15, 23, 42, 0.34);
          backdrop-filter: blur(8px);
        }

        .sp-security-modal {
          position: relative;
          width: min(640px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.96);
          padding: 32px;
          box-shadow: 0 30px 80px rgba(15, 23, 42, 0.22);
          color: #14213d;
        }

        .sp-security-close {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 48px;
          height: 48px;
          border: none;
          border-radius: 16px;
          background: #f5f6fb;
          color: #475569;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .sp-security-close:hover {
          background: #eef2f7;
          transform: scale(1.04);
        }

        .sp-security-header {
          display: flex;
          align-items: center;
          gap: 24px;
          padding-right: 54px;
          margin-bottom: 26px;
        }

        .sp-security-hero {
          width: 106px;
          height: 106px;
          flex-shrink: 0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #10b981;
          background:
            radial-gradient(circle at 30% 20%, #ecfdf5, transparent 45%),
            linear-gradient(135deg, #d1fae5, #f0fdfa);
        }

        .sp-security-header h2 {
          margin: 0;
          font-size: 32px;
          line-height: 1.1;
          font-weight: 800;
          color: #14213d;
        }

        .sp-security-header p {
          margin: 10px 0 0;
          font-size: 16px;
          line-height: 1.55;
          font-weight: 600;
          color: #64748b;
        }

        .sp-security-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .sp-security-card {
          border: 1px solid #e6eaf2;
          border-radius: 22px;
          background: #ffffff;
          overflow: hidden;
          transition: 0.2s ease;
        }

        .sp-security-card.active {
          box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
          border-color: #d7f5e8;
        }

        .sp-security-card-head {
          width: 100%;
          border: none;
          background: transparent;
          padding: 18px;
          display: flex;
          align-items: center;
          gap: 18px;
          text-align: left;
          cursor: pointer;
        }

        .sp-security-icon {
          width: 64px;
          height: 64px;
          flex-shrink: 0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #059669;
          background: linear-gradient(135deg, #dcfce7, #f0fdfa);
        }

        .sp-security-text {
          flex: 1;
        }

        .sp-security-text h3 {
          margin: 0;
          font-size: 17px;
          font-weight: 800;
          color: #14213d;
        }

        .sp-security-text p {
          margin: 7px 0 0;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 600;
          color: #64748b;
        }

        .sp-security-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          color: #10b981;
        }

        .sp-security-actions svg:last-child {
          color: #475569;
          transition: 0.2s ease;
        }

        .sp-security-card.active .sp-security-actions svg:last-child {
          transform: rotate(180deg);
        }

        .sp-security-dropdown {
          padding: 0 20px 18px 100px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .sp-security-point {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 600;
          color: #475569;
        }

        .sp-security-point svg {
          color: #10b981;
          flex-shrink: 0;
        }

        .sp-security-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 24px;
        }

        .sp-security-footer-info {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 18px;
          border-radius: 18px;
          background: linear-gradient(135deg, #ecfdf5, #f8fffd);
        }

        .sp-security-footer-info div {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #10b981;
          background: #d1fae5;
        }

        .sp-security-footer-info p {
          margin: 0;
          font-size: 14px;
          line-height: 1.5;
          font-weight: 600;
          color: #64748b;
        }

        .sp-security-footer-info strong {
          color: #059669;
        }

        .sp-security-button {
          min-width: 120px;
          height: 54px;
          border: none;
          border-radius: 16px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 14px 26px rgba(16, 185, 129, 0.24);
          transition: 0.2s ease;
        }

        .sp-security-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 18px 30px rgba(16, 185, 129, 0.3);
        }

        @media (max-width: 640px) {
          .sp-security-modal {
            padding: 24px;
            border-radius: 24px;
          }

          .sp-security-header {
            align-items: flex-start;
            gap: 16px;
          }

          .sp-security-hero {
            width: 72px;
            height: 72px;
          }

          .sp-security-header h2 {
            font-size: 25px;
          }

          .sp-security-card-head {
            align-items: flex-start;
          }

          .sp-security-icon {
            width: 52px;
            height: 52px;
          }

          .sp-security-actions {
            gap: 8px;
          }

          .sp-security-dropdown {
            padding-left: 18px;
          }

          .sp-security-footer {
            flex-direction: column;
            align-items: stretch;
          }

          .sp-security-button {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}