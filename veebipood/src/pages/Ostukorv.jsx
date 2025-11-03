import { useContext, useState } from "react"
import { useTranslation } from "react-i18next";
import Pakiautomaadid from "../components/Pakiautomaadid";
import Makse from "../components/Makse";
import { CartSumContext } from "../context/CartSumContext";

function Ostukorv() {
  const { t } = useTranslation();
  const [tooted, setTooted] = useState(JSON.parse(localStorage.getItem("ostukorv")) || []);
  const {kogusumma, setKogusumma} = useContext(CartSumContext);

  function tyhjenda() {
    setKogusumma(0);
    setTooted([]);
    localStorage.setItem("ostukorv", "[]");
  }

  function vahenda(index) {
    setKogusumma(kogusumma - tooted[index].toode.hind);
    tooted[index].kogus--;
    if (tooted[index].kogus === 0) {
      kustuta(index, true);
      return;
    }
    setTooted([...tooted]);
    localStorage.setItem("ostukorv", JSON.stringify(tooted));
  }

  function suurenda(index) {
    setKogusumma(kogusumma + tooted[index].toode.hind);
    tooted[index].kogus++;
    setTooted([...tooted]);
    localStorage.setItem("ostukorv", JSON.stringify(tooted));
  } 

  function kustuta(index, vahendamisel) {
    if (!vahendamisel) {
      setKogusumma(kogusumma - tooted[index].toode.hind * tooted[index].kogus); // uuendan Menus summat
    }
    tooted.splice(index,1); // teen tegevuse
    setTooted([...tooted]); // uuendan HTMLi
    localStorage.setItem("ostukorv", JSON.stringify(tooted)); // uuendan LocalStorage-t
  }

  function arvutaKokku() {
    let sum = 0;
    tooted.forEach(t => sum = sum + t.toode.hind * t.kogus);
    return sum;
  }

  return (
    <div>
      <div>Ostukorvis on {tooted.length} toodet</div>
      <button onClick={tyhjenda}>{t("cart.tyhjenda")}</button>
      <br /><br />

      {/* <div>Coca-cola</div>
      <div>Fanta</div>
      <div>Sprite</div> */}
      
      {tooted.map((ostukorviToode, index) => 
        <div key={index}>
          <div>{ostukorviToode.toode.nimi}</div>
          <div>{ostukorviToode.toode.hind}€</div>
          <button onClick={() => vahenda(index)}>-</button>
          <div>{ostukorviToode.kogus}tk</div>
          <button onClick={() => suurenda(index)}>+</button>
          <div>{ostukorviToode.toode.hind*ostukorviToode.kogus}€</div>
          <button onClick={() => kustuta(index)}>x</button>
        </div>)}

      <br /><br />

      <Pakiautomaadid />
      <br />
      <Makse summa={arvutaKokku()} />
      <br />
      <div>{t("cart.kogusumma")}: {arvutaKokku()} €</div>
    </div>
  )
}

export default Ostukorv