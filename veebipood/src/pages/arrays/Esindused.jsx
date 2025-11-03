import { useState } from "react"
import keskusedFailist from "../../data/esindused.json"
import { Link } from "react-router-dom";

function Esindused() {
  const [linn, setLinn] = useState("Tallinn");
  const [keskused, setKeskused] = useState(keskusedFailist);

  function sorteeriAZ() {
    keskused.sort((a,b) => a.keskus.localeCompare(b.keskus));
    setKeskused([...keskused]);
  }

  function sorteeriZA() {
    keskused.sort((a,b) => b.keskus.localeCompare(a.keskus));
    setKeskused([...keskused]);
  }

  function arvutaKokku() {
    let sum = 0;
    keskused.forEach(item => sum = sum + item.keskus.length)
    return sum;
  }

  function otsi(otsing) {
    const vastus = keskusedFailist.filter(item => item.keskus.includes(otsing));
    setKeskused(vastus);
  }

  return (
    <div>
      <button className={linn === "Tallinn" ? "esindus-aktiivne": undefined} onClick={() => setLinn("Tallinn")}>Tallinn (6)</button>
      <button className={linn === "Tartu" ? "esindus-aktiivne": undefined} onClick={() => setLinn("Tartu")}>Tartu (2)</button>
      <button className={linn === "Narva" ? "esindus-aktiivne": undefined} onClick={() => setLinn("Narva")}>Narva (1)</button>
      <button className={linn === "Pärnu" ? "esindus-aktiivne": undefined} onClick={() => setLinn("Pärnu")}>Pärnu (1)</button>
      <br /><br />

      {linn === "Tallinn" &&
      <>
        <input onChange={(e) => otsi(e.target.value)} type="text" />
        <div>Keskusi kokku: {keskused.length}</div>
        <button onClick={sorteeriAZ}>Sorteeri A-Z</button>
        <button onClick={sorteeriZA}>Sorteeri Z-A</button>
       {keskused.map(item => 
        <div key={item.keskus}>
          {item.keskus}
          <Link to={"/esindus/" + item.keskus}>
            <button>Vt detailsemalt</button>
          </Link>
        </div>
       )}

       <div>Kõikide keskuste tähemärgid kokku: {arvutaKokku()}</div>
      </>}

      {linn === "Tartu" &&
      <>
        <div>Lõunakeskus</div>
        <div>Raatuse</div>
      </>}

      {linn === "Narva" && <div>Fama</div>}

      {linn === "Pärnu" && <div>Port Artur 2</div>}
    </div>
  )
}

export default Esindused