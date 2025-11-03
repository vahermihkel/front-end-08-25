import { useRef, useState } from "react";
import esindusedFailist from "../../data/esindused.json"
import { Link } from "react-router-dom";

function HaldaEsindused() {
  const [esindused, setEsindused] = useState(esindusedFailist);
  const keskusRef = useRef();
  const aadressRef = useRef();
  const telefonRef = useRef();

  function sisesta() {
    const uusEsindus = {
      keskus: keskusRef.current.value,
      aadress: aadressRef.current.value,
      tel: telefonRef.current.value
    }

    esindusedFailist.push(uusEsindus);
    setEsindused([...esindusedFailist]);
  }
  
  function kustuta(index) {
    esindusedFailist.splice(index, 1);
    setEsindused([...esindusedFailist]);
  }

  function kustutaEsimene() {
    esindusedFailist.splice(0, 1);
    setEsindused([...esindusedFailist]);
  }

  function kustutaTeine() {
    esindusedFailist.splice(1, 1);
    setEsindused([...esindusedFailist]);
  }

  return (
    <div>
      <button onClick={() => kustutaEsimene()}>Kustuta esimene</button>
      <button onClick={() => kustutaTeine()}>Kustuta teine</button>
      <button onClick={() => kustuta(2)}>Kustuta kolmas</button>
      <button onClick={() => kustuta(3)}>Kustuta neljas</button>

      <br /><br />

      <label>Keskus</label> <br />
      <input ref={keskusRef} type="text" /> <br />
      <label>Aadress</label> <br />
      <input ref={aadressRef} type="text" /> <br />
      <label>Telefon</label> <br />
      <input ref={telefonRef} type="text" /> <br />
      <button onClick={sisesta}>Sisesta</button>

      <table>
        <thead>
          <tr>
            <th>Index</th>
            <th>Järjekorranumber</th>
            <th>Esindus</th>
            <th>Aadress</th>
            <th>Telefon</th>
            <th>Kustuta nupp</th>
            <th>Muuda nupp</th>
          </tr>
        </thead>
        <tbody>
          {esindused.map((esindus, index) => 
            <tr key={esindus.keskus}>
              <td>{index}</td>
              <td>{index+1}</td>
              <td>{esindus.keskus}</td>
              <td>{esindus.aadress}</td>
              <td>{esindus.tel}</td>
              <td><button onClick={() => kustuta(index)}>x</button></td>
              <td>
                <Link to={"/muuda-esindus/" + index}>
                  <button>Muuda</button>
                </Link>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default HaldaEsindused