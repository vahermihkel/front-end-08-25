import { useState } from "react";
import { CartSumContext } from "./CartSumContext";


export const CartSumContextProvider = ({children}) => {
  const [kogusumma, setKogusumma] = useState(arvutaKokku());

  function arvutaKokku() {
    const ostukorvLS = JSON.parse(localStorage.getItem("ostukorv")) || [];
    let sum = 0;
    ostukorvLS.forEach(t => sum = sum + t.toode.hind * t.kogus);
    return sum;
  }

  return (
    <CartSumContext.Provider value={{kogusumma, setKogusumma}}>
      {children}
    </CartSumContext.Provider>
  )
} 