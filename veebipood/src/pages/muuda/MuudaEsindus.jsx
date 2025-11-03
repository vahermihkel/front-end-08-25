import { useNavigate, useParams } from "react-router-dom"
import esindusedFailist from "../../data/esindused.json"
import { useState } from "react";

function MuudaEsindus() {
  const { index } = useParams();
  const [leitud, setEsindus] = useState(esindusedFailist[index]);
  const suuna = useNavigate();

   function muuda() {
    if (!leitud.keskus || !leitud.tel || !leitud.aadress) {
      alert("Tühja väljaga ei saa sisestada!");
      return;
    }

    esindusedFailist[index] = leitud;
    suuna("/halda-esindused");
  }

  return (
    <div>
      <div>{JSON.stringify(leitud)}</div>
      <label>Keskus</label> <br />
      <input 
        onChange={(e) => setEsindus({...leitud, keskus: e.target.value})} 
        defaultValue={leitud.nimi} type="text" /> <br />
      <label>Hind</label> <br />
      <input 
        onChange={(e) => setEsindus({...leitud, aadress: e.target.value})} 
        defaultValue={leitud.hind} type="number" /> <br />
      <label>Pilt</label> <br />
      <input 
        onChange={(e) => setEsindus({...leitud, tel: e.target.value})} 
        defaultValue={leitud.pilt} type="text" /> <br />
      <label>Aktiivne</label> <br />
      <button onClick={muuda}>Muuda</button>
    </div>
  )
}

export default MuudaEsindus