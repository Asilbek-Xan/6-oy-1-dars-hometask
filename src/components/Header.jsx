import headerLogo from "../assets/logo.svg";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <a className="logo" href="index.html">
          <img className="logo" src={headerLogo} alt="Ansormed" />
        </a>
        <nav className="header-links">
          <li>
            <a href="#" className="header-link">
              <b>XIZMATLAR</b>
            </a>
          </li>
          <li>
            <a href="#" className="header-link">
              <b>DORILAR</b>
            </a>
          </li>
          <li>
            <a href="#" className="header-link">
              <b>ASAL</b>
            </a>
          </li>
          <li>
            <a href="#" className="header-link">
              <b>KONTAKTLAR</b>
            </a>
          </li>
          <li>
            <a href="#" className="header-link">
              <b>BLOG</b>
            </a>
          </li>
        </nav>
        <a href="#" className="red-button header-button">
          <b>QABULGA YOZILISH</b>
        </a>
      </div>
    </header>
  );
}