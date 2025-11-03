import { Link } from "react-router-dom"
import { useTranslation } from 'react-i18next';

function Menu() {
  const { t, i18n } = useTranslation();

  function muudaKeel(uusKeel) {
    i18n.changeLanguage(uusKeel);
    localStorage.setItem("keel", uusKeel);
  }

  // return <h1>{t('Welcome to React')}</h1>

  return (
    <div>
      <Link to="/">
        <img className="pilt" src="https://cdn.britannica.com/16/126516-050-2D2DB8AC/Triumph-Rocket-III-motorcycle-2005.jpg" alt="" />
      </Link>

      <Link to="/ostukorv">
        <button>{t("menu.ostukorv")}</button>
      </Link>

      <Link to="/lisa-toode">
        <button>{t("menu.lisa-toode")}</button>
      </Link>

      <Link to="/seaded">
        <button>{t("menu.seaded")}</button>
      </Link>

      <Link to="/osta-kinkekaart">
        <button>{t("menu.kinkekaart")}</button>
      </Link>

      <Link to="/kalkulaator">
        <button>{t("menu.kalkulaator")}</button>
      </Link>

      <Link to="/arrays-home">
        <button>Arrays</button>
      </Link>

      <Link to="/halda-home">
        <button>{t("menu.halda")}</button>
      </Link>

      <Link to="/api-home">
        <button>{t("menu.api")}</button>
      </Link>

       <Link to="/kontakteeru">
        <button>{t("menu.contact")}</button>
      </Link>

       <Link to="/kaart">
        <button>{t("menu.map")}</button>
      </Link>

      <button onClick={() => muudaKeel("et")}>Eesti</button>
      <button onClick={() => muudaKeel("en")}>Inglise</button>
    </div>
  )
}

export default Menu