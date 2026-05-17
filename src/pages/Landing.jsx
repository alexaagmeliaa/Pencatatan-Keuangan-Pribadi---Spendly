import { useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiBarChart2,
  FiBell,
  FiCalendar,
  FiDownload,
  FiHome,
  FiLogOut,
  FiPieChart,
  FiSettings,
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiCreditCard,
} from "react-icons/fi";

function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FiCreditCard />,
      title: "Catat Transaksi",
      text: "Catat pemasukan dan pengeluaran harian dengan mudah dan cepat.",
      color: "#f72d73",
    },
    {
      icon: <FiTarget />,
      title: "Target Tabungan",
      text: "Buat target keuangan dan pantau progres tabunganmu secara rutin.",
      color: "#21c79c",
    },
    {
      icon: <FiPieChart />,
      title: "Analisis Keuangan",
      text: "Lihat ringkasan, grafik, dan pola transaksi untuk keputusan terbaik.",
      color: "#7b5cff",
    },
    {
      icon: <FiCalendar />,
      title: "Jadwal Keuangan",
      text: "Atur jadwal tagihan atau pemasukan rutin agar tidak terlewat.",
      color: "#ffb31a",
    },
    {
      icon: <FiDownload />,
      title: "Ekspor Data",
      text: "Ekspor laporan keuangan kamu ke format CSV dengan sekali klik.",
      color: "#36c6d9",
    },
  ];

  return (
    <div className="landing-page">
      <style>{`
        .landing-page {
          min-height: 100vh;
          background:
            radial-gradient(circle at 88% 12%, rgba(247,45,115,0.22), transparent 28%),
            radial-gradient(circle at 75% 42%, rgba(123,92,255,0.20), transparent 30%),
            linear-gradient(180deg, #07111f 0%, #081426 45%, #0a1322 100%);
          color: #ffffff;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          overflow-x: hidden;
        }

        .container {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
        }

        .navbar {
          height: 92px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 950;
          font-size: 24px;
          letter-spacing: -0.6px;
        }

        .brand-mark {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: linear-gradient(135deg, #ffca28, #f72d73);
          color: #06101f;
          display: grid;
          place-items: center;
          font-weight: 950;
          transform: skew(-10deg);
        }

        .brand small {
          display: block;
          font-size: 9px;
          letter-spacing: 0.8px;
          margin-top: -4px;
          color: rgba(255,255,255,0.72);
        }


        .nav-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        button {
          font-family: inherit;
        }

        .btn {
          height: 48px;
          padding: 0 24px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.16);
          background: rgba(255,255,255,0.04);
          color: white;
          font-weight: 900;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: 0.2s ease;
        }

        .btn:hover {
          transform: translateY(-2px);
        }

        .btn-primary {
          border: none;
          background: linear-gradient(135deg, #f72d73, #7b5cff);
          box-shadow: 0 16px 36px rgba(247,45,115,0.28);
        }

        .btn-light {
          background: #ffffff;
          color: #141b2d;
        }

        .hero {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          align-items: center;
          gap: 48px;
          padding: 56px 0 80px;
        }

        .badge {
          width: fit-content;
          display: flex;
          align-items: center;
          gap: 9px;
          border: 1px solid rgba(255,255,255,0.16);
          background: rgba(255,255,255,0.05);
          color: #ffd252;
          border-radius: 999px;
          padding: 9px 16px;
          font-size: 13px;
          font-weight: 900;
          margin-bottom: 24px;
        }

        .hero h1 {
          font-size: clamp(44px, 6vw, 72px);
          line-height: 1.04;
          margin: 0 0 24px;
          letter-spacing: -2.5px;
          font-weight: 950;
        }

        .hero h1 span {
          background: linear-gradient(135deg, #f72d73, #7b5cff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero p {
          color: rgba(255,255,255,0.72);
          font-size: 18px;
          line-height: 1.8;
          margin: 0;
          max-width: 560px;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          margin-top: 34px;
          flex-wrap: wrap;
        }

        .mini-stats {
          margin-top: 36px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 18px;
          overflow: hidden;
          max-width: 560px;
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(20px);
        }

        .mini-stat {
          padding: 18px 16px;
          border-right: 1px solid rgba(255,255,255,0.1);
        }

        .mini-stat:last-child {
          border-right: none;
        }

        .mini-stat strong {
          display: block;
          font-size: 13px;
          margin-top: 8px;
        }

        .mini-stat span {
          color: rgba(255,255,255,0.58);
          font-size: 11px;
        }

        .dashboard-wrap {
          position: relative;
          min-height: 560px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dashboard {
          width: 100%;
          border: 1px solid rgba(255,255,255,0.16);
          background: rgba(13,22,40,0.88);
          border-radius: 28px;
          box-shadow: 0 32px 90px rgba(0,0,0,0.42);
          overflow: hidden;
          display: grid;
          grid-template-columns: 150px 1fr;
        }

        .dash-sidebar {
          border-right: 1px solid rgba(255,255,255,0.1);
          padding: 24px 18px;
        }

        .dash-logo {
          font-weight: 950;
          margin-bottom: 30px;
          color: #ffffff;
        }

        .dash-menu {
          display: grid;
          gap: 12px;
        }

        .dash-menu div {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border-radius: 12px;
          color: rgba(255,255,255,0.68);
          font-size: 12px;
          font-weight: 800;
        }

        .dash-menu div.active {
          background: rgba(247,45,115,0.16);
          color: #f72d73;
        }

        .dash-content {
          padding: 28px;
        }

        .dash-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
        }

        .dash-title h3 {
          margin: 0;
          font-size: 22px;
        }

        .dash-card-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 16px;
        }

        .dash-card,
        .chart-card,
        .bottom-card {
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.045);
          border-radius: 18px;
          padding: 18px;
        }

        .dash-card span {
          color: rgba(255,255,255,0.6);
          font-size: 12px;
          font-weight: 700;
        }

        .dash-card strong {
          display: block;
          margin-top: 8px;
          font-size: 20px;
        }

        .chart-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .chart-title {
          font-weight: 900;
          font-size: 13px;
          margin-bottom: 18px;
        }

        .donut {
          width: 150px;
          height: 150px;
          margin: 0 auto;
          border-radius: 999px;
          background: conic-gradient(#7b5cff 0 45%, #ffb31a 45% 68%, #f72d73 68% 84%, #36c6d9 84% 100%);
          display: grid;
          place-items: center;
        }

        .donut div {
          width: 92px;
          height: 92px;
          border-radius: 999px;
          background: #111b31;
          display: grid;
          place-items: center;
          text-align: center;
          font-size: 11px;
          color: rgba(255,255,255,0.7);
        }

        .line-chart {
          height: 150px;
          border-radius: 14px;
          background:
            linear-gradient(135deg, transparent 20%, rgba(33,199,156,0.18) 21%, transparent 26%),
            linear-gradient(45deg, transparent 30%, rgba(247,45,115,0.2) 31%, transparent 36%),
            repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 34px);
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-top: 16px;
        }

        .bottom-card {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .bottom-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          font-size: 22px;
        }

        .floating-notif {
          position: absolute;
          top: 20px;
          right: 0;
          width: 310px;
          border: 1px solid rgba(255,255,255,0.14);
          background: rgba(12,18,34,0.94);
          border-radius: 18px;
          padding: 18px;
          box-shadow: 0 24px 70px rgba(0,0,0,0.42);
        }

        .floating-notif h4 {
          margin: 0 0 14px;
          font-size: 14px;
        }

        .notif-item {
          display: flex;
          gap: 12px;
          padding: 12px 0;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .notif-item:first-of-type {
          border-top: none;
        }

        .notif-dot {
          width: 36px;
          height: 36px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .notif-item strong {
          display: block;
          font-size: 12px;
        }

        .notif-item span {
          color: rgba(255,255,255,0.58);
          font-size: 11px;
        }

        .section {
          padding: 72px 0;
        }

        .section-head {
          text-align: center;
          max-width: 660px;
          margin: 0 auto 44px;
        }

        .section-label {
          width: fit-content;
          margin: 0 auto 16px;
          border: 1px solid rgba(247,45,115,0.5);
          color: #ff5e9b;
          border-radius: 999px;
          padding: 8px 16px;
          font-weight: 900;
          font-size: 12px;
        }

        .section-head h2 {
          margin: 0 0 14px;
          font-size: clamp(30px, 4vw, 42px);
          line-height: 1.18;
          letter-spacing: -1px;
        }

        .section-head p {
          margin: 0;
          color: rgba(255,255,255,0.66);
          line-height: 1.7;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 18px;
        }

        .feature-card {
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.045);
          border-radius: 22px;
          padding: 28px 22px;
          text-align: center;
        }

        .feature-icon {
          width: 66px;
          height: 66px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          margin: 0 auto 20px;
          font-size: 30px;
          color: #ffffff;
        }

        .feature-card h3 {
          margin: 0 0 10px;
          font-size: 16px;
        }

        .feature-card p {
          margin: 0;
          color: rgba(255,255,255,0.64);
          line-height: 1.6;
          font-size: 13px;
        }

        .steps-section {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 44px;
          align-items: center;
        }

        .steps-left h2 {
          font-size: 38px;
          line-height: 1.18;
          margin: 0 0 16px;
        }

        .steps-left p {
          color: rgba(255,255,255,0.66);
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .steps-box {
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.045);
          border-radius: 22px;
          overflow: hidden;
        }

        .step-item {
          display: grid;
          grid-template-columns: 58px 1fr 54px;
          align-items: center;
          gap: 16px;
          padding: 24px;
          border-bottom: 1px solid rgba(255,255,255,0.09);
        }

        .step-item:last-child {
          border-bottom: none;
        }

        .step-number {
          width: 38px;
          height: 38px;
          border-radius: 999px;
          background: linear-gradient(135deg, #7b5cff, #f72d73);
          display: grid;
          place-items: center;
          font-weight: 950;
        }

        .step-item h3 {
          margin: 0 0 6px;
          font-size: 17px;
        }

        .step-item p {
          margin: 0;
          color: rgba(255,255,255,0.62);
          font-size: 13px;
          line-height: 1.5;
        }

        .step-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          border: 1px solid rgba(247,45,115,0.35);
          color: #ff5e9b;
          display: grid;
          place-items: center;
          font-size: 22px;
        }

        .cta {
          margin: 48px auto 0;
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 28px;
          padding: 40px 48px;
          background:
            radial-gradient(circle at 88% 50%, rgba(247,45,115,0.35), transparent 28%),
            linear-gradient(135deg, rgba(123,92,255,0.5), rgba(247,45,115,0.24));
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
        }

        .cta h2 {
          margin: 0 0 10px;
          font-size: 34px;
          line-height: 1.15;
        }

        .cta p {
          margin: 0;
          color: rgba(255,255,255,0.74);
        }

        .cta-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        @media (max-width: 1050px) {
          .hero,
          .steps-section {
            grid-template-columns: 1fr;
          }

          .dashboard-wrap {
            min-height: auto;
          }

          .floating-notif {
            display: none;
          }

          .feature-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 720px) {
          .nav-menu {
            display: none;
          }

          .navbar {
            height: 78px;
          }

          .hero {
            padding-top: 28px;
          }

          .dashboard {
            grid-template-columns: 1fr;
          }

          .dash-sidebar {
            display: none;
          }

          .dash-card-grid,
          .chart-grid,
          .bottom-grid,
          .feature-grid {
            grid-template-columns: 1fr;
          }

          .mini-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta {
            padding: 30px;
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <header className="container navbar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            SPENDLY
            <small>DAILY EXPENSE TRACKER</small>
          </div>
        </div>

        <div className="nav-actions">
          <button className="btn" onClick={() => navigate("/login")}>
            Masuk
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/register")}>
            Daftar Gratis
          </button>
        </div>
      </header>

      <main>
        <section className="container hero">
          <div>
            <div className="badge">
              ⚡ Kelola Keuangan Lebih Cerdas
            </div>

            <h1>
              Atur keuanganmu, capai tujuan <span>tanpa stres.</span>
            </h1>

            <p>
              Spendly membantumu mencatat transaksi, memantau pengeluaran,
              mengelola jadwal keuangan, dan mencapai target tabungan dalam
              satu aplikasi yang aman.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => navigate("/register")}>
                Mulai Sekarang <FiArrowRight />
              </button>
              <button className="btn" onClick={() => document.getElementById("fitur")?.scrollIntoView({ behavior: "smooth" })}>
                Jelajahi Fitur
              </button>
            </div>

            <div className="mini-stats">
              <div className="mini-stat">
                <FiTrendingUp color="#ffca28" />
                <strong>Real-time Update</strong>
                <span>Data terbaru</span>
              </div>
              <div className="mini-stat">
                <FiShield color="#21c79c" />
                <strong>Data Aman</strong>
                <span>Privasi terjaga</span>
              </div>
              <div className="mini-stat">
                <FiDownload color="#36c6d9" />
                <strong>Ekspor Data</strong>
                <span>Format CSV</span>
              </div>
              <div className="mini-stat">
                <FiPieChart color="#7b5cff" />
                <strong>Dark Mode</strong>
                <span>Tampilan nyaman</span>
              </div>
            </div>
          </div>

          <div className="dashboard-wrap">
            <div className="dashboard">
              <aside className="dash-sidebar">
                <div className="dash-logo">SPENDLY</div>

                <div className="dash-menu">
                  <div className="active"><FiHome /> Home</div>
                  <div><FiPieChart /> Analisis</div>
                  <div><FiTarget /> Lainnya</div>
                  <div><FiCalendar /> Riwayat</div>
                  <div style={{ marginTop: 120 }}><FiSettings /> Pengaturan</div>
                  <div><FiLogOut /> Logout</div>
                </div>
              </aside>

              <section className="dash-content">
                <div className="dash-title">
                  <h3>Beranda</h3>
                  <FiBell />
                </div>

                <div className="dash-card-grid">
                  <div className="dash-card">
                    <span>Total Saldo</span>
                    <strong>Rp 45.200.000</strong>
                  </div>
                  <div className="dash-card">
                    <span>Pemasukan</span>
                    <strong style={{ color: "#21c79c" }}>Rp 15.000.000</strong>
                  </div>
                  <div className="dash-card">
                    <span>Pengeluaran</span>
                    <strong style={{ color: "#f72d73" }}>Rp 3.250.000</strong>
                  </div>
                </div>

                <div className="chart-grid">
                  <div className="chart-card">
                    <div className="chart-title">Ringkasan Pengeluaran</div>
                    <div className="donut">
                      <div>Total<br />Rp 20.950.000</div>
                    </div>
                  </div>

                  <div className="chart-card">
                    <div className="chart-title">Trend Transaksi</div>
                    <div className="line-chart" />
                  </div>
                </div>

                <div className="bottom-grid">
                  <div className="bottom-card">
                    <div className="bottom-icon" style={{ background: "rgba(33,199,156,0.18)", color: "#21c79c" }}>
                      <FiTarget />
                    </div>
                    <div>
                      <strong>Target Tabungan</strong>
                      <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.58)", fontSize: 12 }}>
                        Pantau dan capai tujuan tabunganmu
                      </p>
                    </div>
                  </div>

                  <div className="bottom-card">
                    <div className="bottom-icon" style={{ background: "rgba(123,92,255,0.18)", color: "#9b7cff" }}>
                      <FiCalendar />
                    </div>
                    <div>
                      <strong>Jadwal Keuangan</strong>
                      <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.58)", fontSize: 12 }}>
                        Kelola jadwal pemasukan dan pengeluaran
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="floating-notif">
              <h4>Notifikasi</h4>

              <div className="notif-item">
                <div className="notif-dot" style={{ background: "#21c79c" }}>
                  <FiCalendar />
                </div>
                <div>
                  <strong>Pengingat Jadwal</strong>
                  <span>Tagihan listrik jatuh tempo besok</span>
                </div>
              </div>

              <div className="notif-item">
                <div className="notif-dot" style={{ background: "#f72d73" }}>
                  <FiTarget />
                </div>
                <div>
                  <strong>Target Hampir Tercapai</strong>
                  <span>Kamu sudah mencapai 80% target tabungan</span>
                </div>
              </div>

              <div className="notif-item">
                <div className="notif-dot" style={{ background: "#ffb31a" }}>
                  <FiBarChart2 />
                </div>
                <div>
                  <strong>Laporan Bulanan Siap</strong>
                  <span>Laporan Mei sudah tersedia</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="fitur" className="container section">
          <div className="section-head">
            <div className="section-label">FITUR UTAMA</div>
            <h2>Semua yang kamu butuhkan dalam satu aplikasi</h2>
            <p>
              Spendly hadir dengan fitur lengkap untuk membantumu mengelola
              keuangan dengan lebih baik setiap hari.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <div className="feature-card" key={feature.title}>
                <div
                  className="feature-icon"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color}, #7b5cff)`,
                  }}
                >
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container section steps-section">
          <div className="steps-left">
            <div className="section-label" style={{ margin: "0 0 16px" }}>
              CARA KERJA
            </div>
            <h2>3 langkah mudah mengelola keuanganmu</h2>
            <p>
              Mulai perjalanan finansial yang lebih baik hanya dengan tiga
              langkah sederhana.
            </p>
            <button className="btn btn-primary" onClick={() => navigate("/register")}>
              Buat Akun Gratis
            </button>
          </div>

          <div className="steps-box">
            <div className="step-item">
              <div className="step-number">1</div>
              <div>
                <h3>Daftar Akun</h3>
                <p>Buat akun Spendly dengan email kamu dan mulai perjalanan finansialmu.</p>
              </div>
              <div className="step-icon"><FiHome /></div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div>
                <h3>Catat Transaksi</h3>
                <p>Masukkan pemasukan atau pengeluaran pertamamu dengan mudah.</p>
              </div>
              <div className="step-icon"><FiCreditCard /></div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div>
                <h3>Pantau & Capai Tujuan</h3>
                <p>Lihat laporan, pantau target tabungan, dan capai tujuan keuanganmu.</p>
              </div>
              <div className="step-icon"><FiTarget /></div>
            </div>
          </div>
        </section>

        <section className="container">
          <div className="cta">
            <div>
              <h2>Siap mengatur keuangan dengan lebih baik?</h2>
              <p>Bergabunglah dengan Spendly sekarang juga dan rasakan kemudahannya.</p>
            </div>

            <div className="cta-actions">
              <button className="btn" onClick={() => navigate("/login")}>
                Masuk ke Akun
              </button>
              <button className="btn btn-light" onClick={() => navigate("/register")}>
                Daftar Sekarang
              </button>
            </div>
          </div>
        </section>

        <footer className="container" style={{ padding: "38px 0", color: "rgba(255,255,255,0.48)", fontSize: 13 }}>
          © 2026 Spendly. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default Landing;