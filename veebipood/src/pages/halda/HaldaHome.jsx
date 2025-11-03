import { useContext } from "react"
import { Link } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"

function HaldaHome() {
  const {sisselogitud} = useContext(AuthContext);

  return (
    <div>
      {sisselogitud ? 
      <>
         <Link to="/halda-autod">
            <button className="nupp">Halda autosid</button>
          </Link>

          <Link to="/halda-esindused">
            <button className="nupp">Halda esindusi</button>
          </Link>

          <Link to="/halda-hinnad">
            <button className="nupp">Halda hindu</button>
          </Link>

          <Link to="/halda-kasutajad">
            <button className="nupp">Halda kasutajaid</button>
          </Link>

          <Link to="/halda-tootajad">
            <button className="nupp">Halda töötajaid</button>
          </Link>

          <Link to="/halda-tooted">
            <button className="nupp">Halda tooteid</button>
          </Link>
      </> : 
      <div>Sul pole õigusi, et hallata</div>
      }
    </div>
  )
}

export default HaldaHome