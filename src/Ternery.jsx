import Dashbord from "./dashboard";
import Login from "./login";

function Ternery() {
    const isLoggedIn = true;
    return (
        <div>
            {isLoggedIn ? <Dashbord /> : <Login />}
        </div>
    );
}
export default Ternery;