function Login() {
    const isLoggedIn = true;
    return (
        <div>
            <h2>Login Page</h2>
            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />
            <button className="btn btn-primary">Login</button>
        </div>
    );
}
export default Login;
