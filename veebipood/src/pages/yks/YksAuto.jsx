import { useParams } from "react-router-dom"
import autodFailist from "../../data/autod.json"

function YksAuto() {
  // <Route path='/auto/:name' element={ <YksAuto /> } /> <------ siit :name
  const { name } = useParams();
  const leitud = autodFailist.find(auto => auto.nimi === name);

  function lisaOstukorvi() {
    const ostukorvLS = JSON.parse(localStorage.getItem("ostukorv")) || [];
    ostukorvLS.push(leitud);
    localStorage.setItem("ostukorv", JSON.stringify(ostukorvLS));
  }

  return (
    <div>
      {/* sama nagu {name} */}
      <div>{leitud.nimi}</div>
      <div>{leitud.hind}</div>
      <div>{leitud.aktiivne ? "Aktiivne" : "Mitteaktiivne"}</div>
      <button onClick={lisaOstukorvi}>Lisa ostukorvi</button>
    </div>
  )
}

export default YksAuto