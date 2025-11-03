import { useEffect, useState } from "react";

function Pakiautomaadid() {
  const [pakiautomaadid, setPakiautomaadid] = useState([]);
  const [riik, setRiik] = useState("EE");
  const [dbPakiautomaadid, setDbPakiautomaadid] = useState([]);

  useEffect(() => {
    fetch("https://www.omniva.ee/locations.json")
      .then(res => res.json())
      .then(json => {
        setPakiautomaadid(json);
        setDbPakiautomaadid(json); // rohkem setDb() ei tee
      })
  }, []);

  function otsi(otsing) {
    const vastus = dbPakiautomaadid.filter(automaat => automaat.NAME.toLowerCase().includes(otsing.toLowerCase()));
    setPakiautomaadid(vastus);
  }

  return (
    <div>
      <button onClick={() => setRiik("EE")}>Eesti</button>
      <button onClick={() => setRiik("LV")}>Läti</button>
      <button onClick={() => setRiik("LT")}>Leedu</button>

      <title>Pakiautomaadi otsing</title>
      <input onChange={(e) => otsi(e.target.value)} type="text" />

      <select>
        {pakiautomaadid
          .filter(automaat => automaat.A0_NAME === riik)
          .map(automaat => <option key={automaat.ZIP}>{automaat.NAME}</option>)}
      </select>
    </div>
  )
}

export default Pakiautomaadid