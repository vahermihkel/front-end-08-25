import { useRef, useState } from "react"

function Kinkekaart() {
  const [summa, setSumma] = useState(20);
  const [kogus, setKogus] = useState(1);
  const emailRef = useRef();

  function sisesta() {
    if (emailRef.current.value === "") {
      alert("Tühja emaili ei saa sisestada!");
      return;
    } 

    if (emailRef.current.value.includes("@") === false) {
      alert("Email peab olema @ märgiga!");
      return;
    } 

    if (emailRef.current.value.length < 6) {
      alert("Email liiga lühike!");
      return;
    } 

    // eslint-disable-next-line no-control-regex
    const regex = /(?:[a-z0-9!#$%&'*+\x2f=?^_`\x7b-\x7d~\x2d]+(?:\.[a-z0-9!#$%&'*+\x2f=?^_`\x7b-\x7d~\x2d]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9\x2d]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9\x2d]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9\x2d]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/g;

    if (regex.test(emailRef.current.value) === false) {
      alert("Email pole õigel kujul");
      return;
    }

    // if (summa === 20 && "summa-aktiivne") {
    //   //klassname tuleb peale
    // }

    alert("Email sisestatud!");
  }

  return (
    <div>
      <button className={summa === 20 ? "summa-aktiivne": undefined} onClick={() => setSumma(20)}>20 €</button>
      <button className={summa === 50 ? "summa-aktiivne": undefined} onClick={() => setSumma(50)}>50 €</button>
      <button className={summa === 100 ? "summa-aktiivne": undefined} onClick={() => setSumma(100)}>100 €</button>
      <br /><br />
      <div>Kinkekaart: {summa} €</div>

      <br /><br />

      <button disabled={kogus === 1} onClick={() => setKogus(kogus - 1)}>-</button>
      <span>{kogus}</span>
      <button onClick={() => setKogus(kogus + 1)}>+</button>

      <br /><br />

      <div>Kokku summa: {summa * kogus} €</div>

      <label>Email</label> <br />
      <input ref={emailRef} type="text" /> <br />
      <button onClick={() => sisesta()}>Sisesta</button>
    </div>
  )
}

export default Kinkekaart