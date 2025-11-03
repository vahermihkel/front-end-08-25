import { useState } from "react"
import autodAndmebaasist from "../../data/autod.json"
import { Link } from "react-router-dom";
import { Table } from "react-bootstrap";

// const autodAndmebaasist = [
//     "Audi",
//     "BMW",
//     "Mercedes",
//     "Toyota",
//     "Honda",
//     "Ford",
//     "Chevrolet",
//     "Volkswagen",
//     "Hyundai", // 7
//     "Kia",
//     "Ferrari" // 7
//   ]


function HaldaAutod() {
  const [autod, setAutod] = useState(autodAndmebaasist);
  const [auto, setAuto] = useState({});

  function sisesta() {
    autodAndmebaasist.push(auto);
    setAutod([...autodAndmebaasist]);
  }

  function kustuta(index) {
    autodAndmebaasist.splice(index, 1);
    // setAutod(autod.slice());
    setAutod([...autodAndmebaasist]);
  }

  return (
    <div>
      <div>Ajutine väljakuvamine: {JSON.stringify(auto)}</div>
      <label>Auto nimi</label> <br />
      <input onChange={(e) => setAuto({...auto, nimi: e.target.value})} type="text" /> <br />
      <label>Auto hind</label> <br />
      <input onChange={(e) => setAuto({...auto, hind: e.target.value})} type="text" /> <br />
      <label>Auto aktiivne</label> <br />
      <input onChange={(e) => setAuto({...auto, aktiivne: e.target.value})} type="text" /> <br />
      <label>Auto pilt</label> <br />
      <input onChange={(e) => setAuto({...auto, pilt: e.target.value})} type="text" /> <br />
      <button onClick={sisesta}>Sisesta</button>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Index</th>
            <th>Järjekorranumber</th>
            <th>Auto nimi</th>
            <th>Auto hind</th>
            <th>Auto aktiivne</th>
            <th>Auto pilt</th>
            <th>Kustuta nupp</th>
            <th>Muuda nupp</th>
          </tr>
        </thead>
        <tbody>
          {autod.map((auto, index) => 
            <tr key={auto.nimi}>
              <td>{index}</td>
              <td>{index+1}</td>
              <td>{auto.nimi}</td>
              <td>{auto.hind}</td>
              <td>{auto.aktiivne ? "Aktiivne" : "Mitteaktiivne"}</td>
              <td>{auto.pilt}</td>
              <td><button onClick={() => kustuta(index)}>x</button></td>
              <td>
                <Link to={"/muuda-auto/" + index}>
                  <button>Muuda</button>
                </Link>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  )
}

export default HaldaAutod