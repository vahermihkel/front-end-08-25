
function Makse(props) {

  function maksa() {
    const url = 'https://igw-demo.every-pay.com/api/v4/payments/oneoff';

    const payload = {
      "account_name": "EUR3D1", // konto nimi, kuhu raha läheb
      "nonce": "asdsaqeq" + Math.random() + new Date(), // iga päring peab olema erinevad tähed ja numbrid. turvaelement
      "timestamp": new Date(), // praegune kpv ja kellaaeg, +/- 5 min. turvaelement
      "amount": props.summa, // summa
      "order_reference": "abcd" + Math.random() * 999999, // tellimuse number. kui on juba makstud, siis viskab errori
      "customer_url": "https://mihkel-veebipood-08-25.web.app", // siia suunatakse pärast makset tagasi
      "api_username": "e36eb40f5ec87fa2" // meie kasutajanimi (portaalist)
    }

    const options = {
      method: 'POST',
      headers: {
        Authorization: 'Basic ZTM2ZWI0MGY1ZWM4N2ZhMjo3YjkxYTNiOWUxYjc0NTI0YzJlOWZjMjgyZjhhYzhjZA==', 
        'content-type': 'application/json'
      },
      body: JSON.stringify(payload)
    };

    fetch(url, options)
      .then(res => res.json())
      .then(json => window.location.href = json.payment_link)
      .catch(err => console.error('error:' + err));
  }


  // <Link to="/ostukorv">
  // HTMLs suunamiseks
  // Reacti rakenduse siseseks suunamiseks (ilma refreshita)

  // <a href={book.url}>
  // HTMLs suunamiseks
  // Reactist välja uuele URL-le suunamiseks

  // useNavigate() --> suuna("/halda-tooteid")
  // JavaScriptis suunamiseks
  // Reacti rakenduse siseseks suunamiseks (ilma refreshita)

  // window.location.href = "everypay.url.com"
  // JavaScriptis suunamiseks
  // Reactist välja uuele URL-le suunamiseks


  // function maksa2() {
  //   fetch("", {method: "POST", body: JSON.stringify(payload), headers: {}})
  //     .then(res => res.json())
  //     .then(json => console.log(json))
  // }

  return (
    <div>
      <button onClick={maksa}>Maksa</button>
    </div>
  )
}

export default Makse