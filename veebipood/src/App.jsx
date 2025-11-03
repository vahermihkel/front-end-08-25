import './App.css'
import Menu from './components/Menu'
import ArraysHome from './pages/arrays/ArraysHome'
import Autod from './pages/arrays/Autod'
import Hinnad from './pages/arrays/Hinnad'
import Kasutajad from './pages/arrays/Kasutajad'
import Tootajad from './pages/arrays/Tootajad'
import Tooted from './pages/arrays/Tooted'
import Avaleht from './pages/Avaleht'
import Esindused from './pages/arrays/Esindused'
import Kalkulaator from './pages/Kalkulaator'
import Kinkekaart from './pages/Kinkekaart'
import LisaToode from './pages/LisaToode'
import NotFound from './pages/NotFound'
import Ostukorv from './pages/Ostukorv'
import Seaded from './pages/Seaded'
import { Route, Routes } from 'react-router-dom'
import HaldaHome from './pages/halda/HaldaHome'
import HaldaAutod from './pages/halda/HaldaAutod'
import HaldaEsindused from './pages/halda/HaldaEsindused'
import HaldaHinnad from './pages/halda/HaldaHinnad'
import HaldaKasutajad from './pages/halda/HaldaKasutajad'
import HaldaTootajad from './pages/halda/HaldaTootajad'
import HaldaTooted from './pages/halda/HaldaTooted'
import MuudaAuto from './pages/muuda/MuudaAuto'
import MuudaEsindus from './pages/muuda/MuudaEsindus'
import MuudaHind from './pages/muuda/MuudaHind'
import MuudaKasutaja from './pages/muuda/MuudaKasutaja'
import MuudaTootaja from './pages/muuda/MuudaTootaja'
import MuudaToode from './pages/muuda/MuudaToode'
import YksAuto from './pages/yks/YksAuto'
import YksEsindus from './pages/yks/YksEsindus'
import YksHind from './pages/yks/YksHind'
import YksKasutaja from './pages/yks/YksKasutaja'
import YksTootaja from './pages/yks/YksTootaja'
import YksToode from './pages/yks/YksToode'
import { useState } from 'react'
import ApiHome from './pages/api/ApiHome'
import Books from './pages/api/Books'
import Cars from './pages/api/Cars'
import Supplier1 from './pages/api/Supplier1'
import Supplier2 from './pages/api/Supplier2'
import Supplier3 from './pages/api/Supplier3'
import Vocabulary from './pages/api/Vocabulary'
import Kaart from './pages/Kaart'
import Kontakteeru from './pages/Kontakteeru'

function App() {
  // const [count, setCount] = useState(0)
  const [tume, setTume] = useState(localStorage.getItem("kasTumeTeema") === "true");

  function muudaMode(kasTume) {
    setTume(kasTume);
    localStorage.setItem("kasTumeTeema", kasTume);
  }

  return (
    <div className={tume ? "dark-mode" : "light-mode"}>
      <Menu />
      <button onClick={() => muudaMode(true)}>Tumedaks</button>
      <button onClick={() => muudaMode(false)}>Heledaks</button>

      <Routes>
        <Route path='/' element={ <Avaleht/> } />
        <Route path='/ostukorv' element={ <Ostukorv /> } />
        <Route path='/lisa-toode' element={ <LisaToode /> } />
        <Route path='/seaded' element={ <Seaded /> } />
        <Route path='/osta-kinkekaart' element={ <Kinkekaart /> } />
        <Route path='/kalkulaator' element={ <Kalkulaator /> } />
        
        <Route path='/arrays-home' element={ <ArraysHome /> } />
        <Route path='/autod' element={ <Autod /> } />
        <Route path='/esindused' element={ <Esindused /> } />
        <Route path='/hinnad' element={ <Hinnad /> } />
        <Route path='/kasutajad' element={ <Kasutajad /> } />
        <Route path='/tootajad' element={ <Tootajad /> } />
        <Route path='/tooted' element={ <Tooted /> } />

        <Route path='/halda-home' element={ <HaldaHome /> } />
        <Route path='/halda-autod' element={ <HaldaAutod /> } />
        <Route path='/halda-esindused' element={ <HaldaEsindused /> } />
        <Route path='/halda-hinnad' element={ <HaldaHinnad /> } />
        <Route path='/halda-kasutajad' element={ <HaldaKasutajad /> } />
        <Route path='/halda-tootajad' element={ <HaldaTootajad /> } />
        <Route path='/halda-tooted' element={ <HaldaTooted /> } />

        <Route path='/muuda-auto/:index' element={ <MuudaAuto /> } />
        <Route path='/muuda-esindus/:index' element={ <MuudaEsindus /> } />
        <Route path='/muuda-hind/:index' element={ <MuudaHind /> } />
        <Route path='/muuda-kasutaja' element={ <MuudaKasutaja /> } />
        <Route path='/muuda-tootaja' element={ <MuudaTootaja /> } />
        <Route path='/muuda-toode' element={ <MuudaToode /> } />

        {/* localhost:8080/auto --> notFound */}
        {/* localhost:8080/auto/Honda --> <div>YksAuto</div> */}
        {/* localhost:8080/auto/Honda/Civic --> notFound */}
        <Route path='/auto/:name' element={ <YksAuto /> } />
        <Route path='/esindus/:shop' element={ <YksEsindus /> } />
        <Route path='/hind/:index' element={ <YksHind /> } />
        <Route path='/kasutaja' element={ <YksKasutaja /> } />
        <Route path='/tootaja' element={ <YksTootaja /> } />
        <Route path='/toode' element={ <YksToode /> } />

        <Route path='/api-home' element={ <ApiHome /> } />
        <Route path='/books' element={ <Books /> } />
        <Route path='/cars' element={ <Cars /> } />
        <Route path='/supplier1' element={ <Supplier1 /> } />
        <Route path='/supplier2' element={ <Supplier2 /> } />
        <Route path='/supplier3' element={ <Supplier3 /> } />
        <Route path='/vocabulary' element={ <Vocabulary /> } />

        <Route path='/kaart' element={ <Kaart /> } />
        <Route path='/kontakteeru' element={ <Kontakteeru /> } />

        <Route path='/*' element={ <NotFound /> } />
      </Routes>
    </div>
  )
}

export default App
