import { Link } from "react-router-dom"

function Menu() {
  return (
    <div>
      <Link to="/">
        <img className="pilt" src="https://cdn.britannica.com/16/126516-050-2D2DB8AC/Triumph-Rocket-III-motorcycle-2005.jpg" alt="" />
      </Link>

      <Link to="/ostukorv">
        <button>Ostukorvi</button>
      </Link>

      <Link to="/lisa-toode">
        <button>Lisa toode</button>
      </Link>

      <Link to="/seaded">
        <button>Seaded</button>
      </Link>

      <Link to="/osta-kinkekaart">
        <button>Kinkekaardid</button>
      </Link>

      <Link to="/kalkulaator">
        <button>Kalkulaator</button>
      </Link>

      <Link to="/arrays-home">
        <button>Arrays</button>
      </Link>

      <Link to="/halda-home">
        <button>Halda</button>
      </Link>
    </div>
  )
}

export default Menu