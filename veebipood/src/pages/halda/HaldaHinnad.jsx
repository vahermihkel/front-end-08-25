import { useRef, useState } from "react";
import hinnadFailist from "../../data/hinnad.json"
import Input from "../../components/ui/Input";

function HaldaHinnad() {
  const [hinnad, setHinnad] = useState(hinnadFailist);
  const hindRef = useRef();
  const sonaRef = useRef();

  function sisesta() {
    hinnadFailist.push({arv: hindRef.current.value, sonana: sonaRef.current.value});
    setHinnad([...hinnadFailist]);
  }
  
  function kustuta(index) {
    hinnadFailist.splice(index, 1);
    setHinnad([...hinnadFailist]);
  }

  function kustutaEsimene() {
    hinnadFailist.splice(0, 1);
    setHinnad([...hinnadFailist]);
  }

  function kustutaTeine() {
    hinnadFailist.splice(1, 1);
    setHinnad([...hinnadFailist]);
  }

  return (
    <div>
      <button onClick={() => kustutaEsimene()}>Kustuta esimene</button>
      <button onClick={() => kustutaTeine()}>Kustuta teine</button>
      <button onClick={() => kustuta(2)}>Kustuta kolmas</button>
      <button onClick={() => kustuta(3)}>Kustuta neljas</button>

      <br /><br />

      <label>Hind</label> <br />
      <input ref={hindRef} type="number" /> <br />
      <Input />
      <label>Hind sõnana</label> <br />
      <input ref={sonaRef} type="text" /> <br />
      <button onClick={sisesta}>Sisesta</button>

      <table>
        <thead>
          <tr>
            <th>Index</th>
            <th>Järjekorranumber</th>
            <th>Hind</th>
            <th>Hind sõnana</th>
            <th>Kustuta nupp</th>
          </tr>
        </thead>
        <tbody>
          {hinnad.map((hind, index) => 
            <tr key={hind.arv}>
              <td>{index}</td>
              <td>{index+1}</td>
              <td>{hind.arv}</td>
              <td>{hind.sonana}</td>
              <td><button onClick={() => kustuta(index)}>x</button></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default HaldaHinnad