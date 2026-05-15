import { useContext } from "react";
import { AppContext } from "./AppContext";
function Profile() {
    const user = useContext(AppContext);
    return (
        <h1>Welcome, {user}</h1>
    )
}
export default Profile;