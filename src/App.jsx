import {
  Shield,
  Zap,
  Globe,
  Lock,
  CheckCircle,
  Send,
} from "lucide-react";

function App() {
  const scrollToPlans = () => {
    document.getElementById("plans").scrollIntoView({
      behavior: "smooth",
    });
  };

  const openTelegram = () => {
    window.open("https://t.me/myhomevpnrobot", "_blank");
  };

  const plans = [
    { title: "🏠 Домашний", price: "115₽" },
    { title: "🔥 Семейный", price: "330₽" },
    { title: "⭐Премиальный", price: "445₽" },
    { title: "🪐 VIP", price: "640₽" },
    { title: "💎 Ультра", price: "899₽" },
    { title: "👑 Делюкс", price: "1.100₽" },
    { title: "💰 Бизнес", price: "1.200₽" },
    { title: "🌐 Глобальный", price: "1.400₽" },
  ];

  return (
    <>
      {/* АНИМИРОВАННЫЙ ФОН */}
      <div className="animated-bg">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="app">
        {/* HEADER */}
        <header className="header">
          <h1>MyHome VPN</h1>

          <nav>
            <button
              onClick={() =>
                document
                  .getElementById("features")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Возможности
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("plans")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Тарифы
            </button>

            <button
              onClick={() =>
                document
                  .getElementById("contacts")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Контакты
            </button>
          </nav>
        </header>

        {/* HERO */}
        <section className="hero">
          <div className="hero-icon">
            <Shield size={80} />
          </div>

          <h2>
            MyHome VPN
            <br />
            Быстро. Безопасно. Анонимно.
          </h2>

          <p>
            Современный VPN-сервис с высокой скоростью,
            стабильным подключением и полной защитой данных.
            Смотри YouTube, Netflix, TikTok и любимые сайты без ограничений.
          </p>

          <div className="hero-buttons">
            <button className="primary" onClick={scrollToPlans}>
              Купить VPN
            </button>

            <button className="secondary" onClick={openTelegram}>
              <Send size={18} />
              VPN-БОТ
            </button>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features" id="features">
          <div className="card">
            <Zap size={44} />

            <h3>Высокая скорость</h3>

            <p>
              Максимально быстрые сервера без лагов и ограничений.
            </p>
          </div>

          <div className="card">
            <Lock size={44} />

            <h3>Полная защита</h3>

            <p>
              Надежное шифрование и защита личных данных 24/7.
            </p>
          </div>

          <div className="card">
            <Globe size={44} />

            <h3>Весь мир открыт</h3>

            <p>
              Доступ к любым сайтам и сервисам без блокировок.
            </p>
          </div>
        </section>

        {/* PLANS */}
        <section className="plans" id="plans">
          <h2>Тарифы</h2>

          <div className="plans-grid">
            {plans.map((plan, index) => (
              <div className="plan-card" key={index}>
                <h3>{plan.title}</h3>

                <div className="price">{plan.price}</div>

                <ul>
                  <li>
                    <CheckCircle size={18} />
                    Безлимитный трафик
                  </li>

                  <li>
                    <CheckCircle size={18} />
                    Все устройства
                  </li>

                  <li>
                    <CheckCircle size={18} />
                    Поддержка 24/7
                  </li>
                </ul>

                <button onClick={openTelegram}>
                  Перейти в бота 🟢
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACTS */}
        <section className="contacts" id="contacts">
          <Send size={52} />

          <h2>Telegram бот</h2>

          <p>
            Быстрая покупка VPN и автоматическая выдача доступа.
          </p>

          <button className="primary" onClick={openTelegram}>
            Перейти в Telegram
          </button>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          © 2026 MyHome VPN — Все права защищены
        </footer>
      </div>

      {/* СТИЛИ */}
      <style>{`
       @font-face {
  font-family: "MyFont";
  src: url("/fonts/MyFont.ttf");
  font-weight: normal;
  font-style: normal;
}

body {
  font-family: "MyFont", sans-serif;
}

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "PublicPixel", sans-serif;
          background: #020617;
          color: white;
          overflow-x: hidden;
        }

        .app {
          position: relative;
          z-index: 2;
        }

        /* АНИМИРОВАННЫЙ ФОН */

        .animated-bg {
          position: fixed;
          width: 100%;
          height: 100%;
          overflow: hidden;
          top: 0;
          left: 0;
          z-index: 0;
          background: linear-gradient(135deg, #020617 0%, #07122b 100%);
        }

        .animated-bg span {
          position: absolute;
          display: block;
          border-radius: 50%;
          background: rgba(0, 132, 255, 0.15);
          animation: float 20s linear infinite;
          bottom: -150px;
        }

        .animated-bg span:nth-child(1) {
          left: 10%;
          width: 120px;
          height: 120px;
          animation-duration: 18s;
        }

        .animated-bg span:nth-child(2) {
          left: 25%;
          width: 180px;
          height: 180px;
          animation-duration: 24s;
        }

        .animated-bg span:nth-child(3) {
          left: 50%;
          width: 90px;
          height: 90px;
          animation-duration: 16s;
        }

        .animated-bg span:nth-child(4) {
          left: 70%;
          width: 220px;
          height: 220px;
          animation-duration: 28s;
        }

        .animated-bg span:nth-child(5) {
          left: 85%;
          width: 140px;
          height: 140px;
          animation-duration: 22s;
        }

        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }

          10% {
            opacity: 1;
          }

          100% {
            transform: translateY(-1200px) rotate(720deg);
            opacity: 0;
          }
        }

        /* HEADER */

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 10%;
          position: sticky;
          top: 0;
          backdrop-filter: blur(12px);
          z-index: 10;
        }

        .header h1 {
          font-size: 32px;
          color: #3ea6ff;
        }

        nav {
          display: flex;
          gap: 14px;
        }

        nav button {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          color: white;
          padding: 10px 18px;
          border-radius: 14px;
          cursor: pointer;
          transition: 0.3s;
        }

        nav button:hover {
          background: #1677ff;
        }

        /* HERO */

        .hero {
          padding: 130px 10%;
          text-align: center;
        }

        .hero-icon {
          margin-bottom: 30px;
          color: #3ea6ff;
        }

        .hero h2 {
          font-size: 68px;
          margin-bottom: 24px;
        }

        .hero p {
          max-width: 760px;
          margin: auto;
          font-size: 20px;
          color: #c1d0e0;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 40px;
          flex-wrap: wrap;
        }

        .primary,
        .secondary,
        .plan-card button {
          border: none;
          cursor: pointer;
          transition: 0.3s;
        }

        .primary {
          background: linear-gradient(135deg, #1677ff, #00c3ff);
          color: white;
          padding: 16px 34px;
          border-radius: 16px;
          font-size: 18px;
          font-weight: bold;
          box-shadow: 0 0 25px rgba(0,140,255,0.35);
        }

        .primary:hover {
          transform: translateY(-4px) scale(1.03);
        }

        .secondary {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          padding: 16px 28px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .secondary:hover {
          background: rgba(255,255,255,0.12);
        }

        /* FEATURES */

        .features {
          padding: 90px 10%;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
        }

        .card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 34px;
          border-radius: 24px;
          backdrop-filter: blur(14px);
          transition: 0.35s;
        }

        .card:hover {
          transform: translateY(-10px);
          border-color: #1d9bf0;
          box-shadow: 0 0 30px rgba(0,132,255,0.2);
        }

        .card svg {
          color: #3ea6ff;
          margin-bottom: 20px;
        }

        .card h3 {
          margin-bottom: 14px;
          font-size: 24px;
        }

        .card p {
          color: #c1d0e0;
          line-height: 1.6;
        }

        /* PLANS */

        .plans {
          padding: 100px 10%;
          text-align: center;
        }

        .plans h2 {
          font-size: 52px;
          margin-bottom: 50px;
        }

        .plans-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }

        .plan-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          padding: 40px 30px;
          transition: 0.35s;
          backdrop-filter: blur(10px);
        }

        .plan-card:hover {
          transform: scale(1.04);
          border-color: #1d9bf0;
          box-shadow: 0 0 40px rgba(0,132,255,0.2);
        }

        .plan-card h3 {
          font-size: 28px;
          margin-bottom: 20px;
        }

        .price {
          font-size: 46px;
          font-weight: bold;
          color: #3ea6ff;
          margin-bottom: 28px;
        }

        .plan-card ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 30px;
          text-align: left;
        }

        .plan-card li {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #d8e1ea;
        }

        .plan-card button {
          width: 100%;
          background: linear-gradient(135deg, #1677ff, #00bfff);
          color: white;
          padding: 16px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: bold;
          box-shadow: 0 0 20px rgba(0,132,255,0.25);
        }

        .plan-card button:hover {
          transform: translateY(-3px);
        }

        /* CONTACTS */

        .contacts {
          padding: 120px 10%;
          text-align: center;
        }

        .contacts svg {
          color: #3ea6ff;
          margin-bottom: 24px;
        }

        .contacts h2 {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .contacts p {
          color: #c1d0e0;
          margin-bottom: 30px;
          font-size: 18px;
        }

        /* FOOTER */

        .footer {
          padding: 40px;
          text-align: center;
          color: #7d8ca3;
        }

        /* MOBILE */

        @media (max-width: 768px) {
          .hero h2 {
            font-size: 42px;
          }

          .hero p {
            font-size: 18px;
          }

          .header {
            flex-direction: column;
            gap: 18px;
          }

          nav {
            flex-wrap: wrap;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}

export default App;