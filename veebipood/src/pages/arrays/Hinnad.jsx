import { useState } from "react"
import hinnadFailist from "../../data/hinnad.json"
import { Link } from "react-router-dom";

function Hinnad() {
  const [hinnad, setHinnad] = useState(hinnadFailist);

  function sorteeriKasvavalt() {
    // const vastus = hinnad.toSorted((a, b) => a - b);
    // setHinnad(vastus);
    
    hinnad.sort((a, b) => a.arv - b.arv);
    setHinnad(hinnad.slice());
  }

  function sorteeriKahanevalt() {
    hinnad.sort((a, b) => b.arv - a.arv);
    setHinnad(hinnad.slice());
  }

  function filtreeriSuuremadKui10() {
    const vastus = hinnad.filter(hind => hind.arv > 10);
    setHinnad(vastus);
  }

  function filtreeriVaiksemadKui100() {
    const vastus = hinnad.filter(hind => hind.arv < 100);
    setHinnad(vastus);
  }

  function arvutaKokku() {
    let sum = 0;
    hinnad.forEach(hind => sum = sum + hind.arv);
    return sum;
  }

  function otsi(otsing) {
    const vastus = hinnadFailist.filter(item => item.arv.toString().includes(otsing));
    setHinnad(vastus);
  }

  return (
    <div>
      <input onChange={(e) => otsi(e.target.value) } type="text" />
      <div>Hinnad kokku: {hinnad.length} tk</div>
      <button onClick={sorteeriKasvavalt}>Sorteeri kasvavalt</button>
      <button onClick={sorteeriKahanevalt}>Sorteeri kahanevalt</button>
      <button onClick={filtreeriSuuremadKui10}>Jäta alles suuremad kui 10</button>
      <button onClick={filtreeriVaiksemadKui100}>Jäta alles väiksemad kui 100</button>
      {hinnad.map((hind, index) => 
        <div key={hind.arv}>
          {hind.arv}
          <Link to={"/hind/" + index}>
            <button>Vt lähemalt</button>
          </Link>
        </div>
      )}
      <div>Hinnad kokku: {arvutaKokku()}</div>
    </div>
  )
}

export default Hinnad