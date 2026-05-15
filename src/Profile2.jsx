import { useContext } from "react";
import { AppContext } from "./AppContext";
function Peofile2() {
    const user = useContext(AppContext);
    return (
        <h3>Hello {user} </h3>
    )
}
export default Peofile2;