import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {

    e.preventDefault();

    // Simple Authentication
    if (username === "admin" && password === "1234") {

      localStorage.setItem("isAuth", true);

      navigate("/dashboard");

    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div style={styles.container}>

      <form style={styles.form} onSubmit={handleLogin}>

        <h2>Login Page</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

      </form>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "100px",
  },

  form: {
    width: "300px",
    padding: "30px",
    boxShadow: "0 0 10px gray",
    borderRadius: "10px",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    fontSize: "16px",
  },

  button: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Login;