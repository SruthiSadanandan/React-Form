import Login from "./Login";
function Logical() {
    const showMessage = true;
    return (
        <div>
            <h1>Welcome</h1>
            {showMessage && <Login />}
        </div>
    );
}
export default Logical;