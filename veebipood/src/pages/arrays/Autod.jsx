import { useContext, useRef, useState } from "react"
import autodAndmebaasist from "../../data/autod.json"
import { Link } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import SortButtons from "../../components/SortButtons";
import { CartSumContext } from "../../context/CartSumContext";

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
  const {kogusumma, setKogusumma} = useContext(CartSumContext);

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

  function lisaOstukorvi(klikitudToode) {
    const ostukorvLS = JSON.parse(localStorage.getItem("ostukorv")) || [];
    const leitud = ostukorvLS.find(t => t.toode.nimi === klikitudToode.nimi)
    if (leitud) {
      leitud.kogus++;
    } else {
      ostukorvLS.push({"kogus": 1,"toode": klikitudToode});
    }
    localStorage.setItem("ostukorv", JSON.stringify(ostukorvLS)); 
    toast.success("Edukalt ostukorvi lisatud!");
    setKogusumma(kogusumma + klikitudToode.hind);
  }

  // Array lisamiseks localStorage-sse:
  // 1. võtta vana seis localStorage-st ( localStorage.getItem(VÕTI) )
  // 1.b kui vana seisu võttes seda võttit localStorage-s pole, siis tuleb võtta tühi array
  // 2. võtta jutumärgid maha ( JSON.parse() )
  // 3. lisada üks toode juurde ( .push() )
  // 4. lisada localStorage-sse tagasi ( localStorage.setItem() )
  // 5. lisada jutumärgid tagasi ( JSON.stringify() )

  function arvutaKokku() {
    let sum = 0;
    // sum = sum + 15000;
    // sum = sum + 25000
    autod.forEach(auto => sum = sum + auto.hind);
    return sum;
  }

  const otsingRef = useRef();

  function otsi() {
    const vastus = autodAndmebaasist.filter(auto => auto.nimi.includes(otsingRef.current.value));
    setAutod(vastus);
  }

  return (
    <div>
      <div>Autosid kokku: {autod.length}</div>
      <input ref={otsingRef} onChange={otsi} type="text" /> <br />
      <SortButtons autod={autod} setAutod={setAutod} />
      <br />
      <button onClick={filtreeriIgaLoppevad}>Jäta alles i-ga lõppevad</button>
      <button onClick={filtreeri7Tahelised}>Jäta alles 7 tähelised</button>
      <button onClick={filtreeriRohkemKui6Tahelised}>Jäta alles vähemalt 6 tähelised</button>
      {autod.map(auto => 
        <div key={auto.nimi}>
          <span>{auto.nimi} - </span>
          <span>{auto.hind}€</span>
          {/* kui pole kaldkriipsu, siis liidab praegusele URL-le juurde
          localhost:8080/autod   +   auto  =   localhost:8080/autod/auto
          ja tuleb NotFound leht, sest sellist URLi App.jsx-s pole nagu /autod/auto
          */}
          <Link to={"/auto/" + auto.nimi}>
            <button>Vt lähemalt</button>
          </Link>
          <button onClick={() => lisaOstukorvi(auto)}>Lisa ostukorvi</button>
        </div>)}

      <div>Kõikide autode hinnad kokku: {arvutaKokku()}</div>

      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        theme="colored"
        />
    </div>
  )
}

export default Autod