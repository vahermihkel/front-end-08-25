import { useState } from "react"
import autodAndmebaasist from "../../data/autod.json"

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


function Autod() {
  const [autod, setAutod] = useState(autodAndmebaasist);

  function sorteeriAZ() {
    autod.sort((a,b) => a.nimi.localeCompare(b.nimi));
    setAutod(autod.slice());
  }

  function sorteeriZA() {
    autod.sort((a,b) => b.nimi.localeCompare(a.nimi));
    setAutod(autod.slice());
  }

  function sorteeriTahedKasv() {
    autod.sort((a,b) => a.nimi.length - b.nimi.length);
    setAutod(autod.slice());
  }

  function sorteeriTahedKah() {
    autod.sort((a,b) => b.nimi.length - a.nimi.length);
    setAutod(autod.slice());
  }

  function sorteeriHindKasv() {
    autod.sort((a,b) => a.hind - b.hind);
    setAutod(autod.slice());
  }

  function sorteeriHindKah() {
    autod.sort((a,b) => b.hind - a.hind);
    setAutod(autod.slice());
  }

  function sorteeriKolmasTahtAZ() {
    autod.sort((a,b) => a.nimi[2].localeCompare(b.nimi[2]));
    setAutod(autod.slice());
  }

  function filtreeriIgaLoppevad() {
    const vastus = autodAndmebaasist.filter(auto => auto.nimi.endsWith("i"));
    setAutod(vastus);
  }

  function filtreeri7Tahelised() {
    const vastus = autodAndmebaasist.filter(auto => auto.nimi.length === 7);
    setAutod(vastus);
  }

  function filtreeriRohkemKui6Tahelised() {
    const vastus = autodAndmebaasist.filter(auto => auto.nimi.length > 6);
    setAutod(vastus);
  }

  return (
    <div>
      <button onClick={sorteeriAZ}>Sorteeri AZ</button>
      <button onClick={sorteeriZA}>Sorteeri ZA</button>
      <button onClick={sorteeriTahedKasv}>Sorteeri tähed kasvavalt</button>
      <button onClick={sorteeriTahedKah}>Sorteeri tähed kahanevalt</button>
      <button onClick={sorteeriKolmasTahtAZ}>Sorteeri kolmas täht AZ</button>
      <button onClick={sorteeriHindKasv}>Sorteeri hind kasv</button>
      <button onClick={sorteeriHindKah}>Sorteeri hind kasv</button>
      <br />
      <button onClick={filtreeriIgaLoppevad}>Jäta alles i-ga lõppevad</button>
      <button onClick={filtreeri7Tahelised}>Jäta alles 7 tähelised</button>
      <button onClick={filtreeriRohkemKui6Tahelised}>Jäta alles vähemalt 6 tähelised</button>
      {autod.map(auto => 
        <div key={auto}>
          {auto.nimi}
        </div>)}
    </div>
  )
}

export default Autod