import { createContext } from "react";

export const AppContext = createContext();

function AppProvider({ children }) {

    const user = "RRR";
   


    return (
        <AppContext.Provider value={user}>
            {children}
        </AppContext.Provider>
    );
}

export default AppProvider;