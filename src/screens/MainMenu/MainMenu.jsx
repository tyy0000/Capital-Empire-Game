import './MainMenu.css'

function MainMenu({onNewGame}) {
  return (
    <main className="main-menu">

      <header className="menu-header">
        <span className="version">VERSION 0.1.0</span>
      </header>

      <section className="menu-left">

        <div className="logo">
          <div className="logo-symbol">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <h1>
            CAPITAL
            <br />
            EMPIRE
          </h1>

          <p className="logo-subtitle">
            ЭКОНОМИЧЕСКАЯ СТРАТЕГИЯ
          </p>
        </div>

        <nav className="menu-buttons">

          <button className="menu-button primary">
            <span>▶</span>
            Продолжить
          </button>

          <button className="menu-button" onClick={onNewGame}>
            <span>＋</span>
            Новая партия
          </button>

          <button className="menu-button">
            <span>↓</span>
            Загрузить
          </button>

          <button className="menu-button">
            <span>⚙</span>
            Настройки
          </button>

          <button className="menu-button">
            <span>↪</span>
            Выход
          </button>

        </nav>

      </section>

      <section className="menu-right">

        <div className="market-network">

          <div className="network-ring ring-one"></div>
          <div className="network-ring ring-two"></div>
          <div className="network-ring ring-three"></div>

          <div className="network-center">
            <strong>CE</strong>
            <span>GLOBAL MARKET</span>
          </div>

          <div className="market-node europe">
            <strong>€</strong>
            <span>EUROPE</span>
          </div>

          <div className="market-node america">
            <strong>$</strong>
            <span>AMERICA</span>
          </div>

          <div className="market-node asia">
            <strong>¥</strong>
            <span>ASIA</span>
          </div>

        </div>

      </section>

      <footer className="menu-footer">
        <span>CAPITAL EMPIRE © 2026</span>
        <span>BUILD YOUR LEGACY</span>
      </footer>

    </main>
  )
}

export default MainMenu