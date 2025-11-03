import { useState } from "react";
import { AuthContext } from "./AuthContext";

export const AuthContextProvider = ({children}) => {
  const [sisselogitud, setSisselogitud] = useState(false);

  return (
    <AuthContext.Provider value={{sisselogitud, setSisselogitud}}>
      {children}
    </AuthContext.Provider>
  )
} 