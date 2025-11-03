import { useState } from "react"
import tootedFailist from "../data/autod.json"

function LisaToode() {
  const [sonum, setSonum] = useState("Lisa uus toode!");
  // const nimiRef = useRef();
  const [toode, setToode] = useState({
    "nimi": "",
    "hind": "",
    "aktiivne": true,
    "pilt": ""
  });

  function lisa() {
    // if (nimiRef.current.value === "") {
    // if (toode.nimi === "" || toode.nimi === undefined) {
    if (!toode.nimi) {
      setSonum("Tühja nimega ei saa sisestada!");
    } else {
      setSonum("Toode lisatud: " + toode.nimi);
      tootedFailist.push(toode);
      setToode({
        "nimi": "",
        "hind": "",
        "aktiivne": true,
        "pilt": ""
      })
    }
  }

  // const lisa = () => {
  //   if (nimiRef.current.value === "") {
  //     setSonum("Tühja nimega ei saa sisestada!");
  //   } else {
  //     setSonum("Toode lisatud: " + nimiRef.current.value);
  //   }
  // }

  return (
    <div>
      <div>{sonum}</div>
      <label>Uue toote nimi</label><br />
      {/* <input ref={nimiRef} type="text" /> <br /> */}
      <input value={toode.nimi} onChange={(e) => setToode({...toode, nimi: e.target.value})} type="text" /> <br />
      <label>Hind</label><br />
      <input value={toode.hind} onChange={(e) => setToode({...toode, hind: Number(e.target.value)})} type="number" /> <br />
      <label>Aktiivne</label><br />
      <input checked={toode.aktiivne} onChange={(e) => setToode({...toode, aktiivne: e.target.checked})} type="checkbox" /> <br />
      <label>Pilt</label><br />
      <input value={toode.pilt} onChange={(e) => setToode({...toode, pilt: e.target.value})} type="text" /> <br />
      <button onClick={() => lisa()}>Sisesta</button>
    </div>
  )
}

export default LisaToode