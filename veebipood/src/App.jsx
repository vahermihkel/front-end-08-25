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

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Menu />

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

        <Route path='/*' element={ <NotFound /> } />
      </Routes>
    </>
  )
}

export default App
