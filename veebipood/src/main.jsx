import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'; // .button-beautiful
import 'leaflet/dist/leaflet.css';
import './index.css' // .button-beautiful
import './i18n';
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CartSumContextProvider } from './context/CartSumContextProvider.jsx';
import { AuthContextProvider } from './context/AuthContextProvider.jsx';

// let summa = 2;
// summa = 3;
// .green {color: green};
// .green {rgb(0,255,0)}

// import MIDAGI from "KUSKILT"; --> ainult siin failis
// import "KUSKILT"; --> üle terve rakenduse

// import { MIDAGI } from "KUSKILT" --> võtan tüki sealt
// import MIDAGI from "KUSKILT" --> võtan terve mooduli

// import MIDAGI from "../" või "./" --> meie failidest (src kaustast)
// import MIDAGI from "sõna" --> node_module'st


// URL vahetamiseks + HTMLi muutmiseks samal ajal (navigation / routing):
// 1. npm i react-router-dom ---> võtab internetist ja paneb vajalikud koodilõigud
//      node_modules kausta
// 2. võtame node_modules seest, react-router-dom kaustast   BrowserRouteri impordi abil
// 3. ümbritseme App.jsx faili (<App />) selle imporditud BrowserRouteriga
// 4. teeme App.jsx failis URL ja HTML seoseid

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartSumContextProvider>
        <AuthContextProvider>
          <App />
        </AuthContextProvider>
      </CartSumContextProvider>
    </BrowserRouter>
  </StrictMode>,
)

//1. T 26.08 - muutujad, tingimused
//2. N 28.08 - tsüklid, objektid
//3. E 01.09 - React algus, navigeerimine
//4. R 05.09 - useState
//5. E 08.09 - kalkulaator, onChange, useRef
//6. R 12.09 - arrays
//7. E 15.09 - kustutamine, tabel, faili tõstmine, objektid, lisamine
//8. R 19.09 - useParams(). muutmine. useNavigate()
//9. E 22.09 - lisaToode, dark/light mode, tõlge, localStorage, ostukorv
//10.R 26.09 - kokkuarvutus, kogus ostukorvis, otsing, API
//11.E 29.09 - pakiautomaadid, makse API
// Enne reedet 03.10 panna Firebase serverisse üles
//12.R 03.10 - emaili saatmine, kaardirakendus, Bootstrap/MUI/Tailwind
//13.E 06.10 - context
//14.R 10.10 - back-end
//15.E 13.10
//16.L 18.10
//17.DISAINER
//18.06.11  9.00-10.30 lõpuprojekti esitlemine

// front-end
// back-end
// cloud: virtualiseerimine (Docker, Kubernetes), cache (Redis)

// arhitekt