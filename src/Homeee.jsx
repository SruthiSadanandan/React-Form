import { Link } from "react-router-dom";

function Homeee() {
  return (
    <div style={styles.container}>
      <h1>Welcome to React Authentication App</h1>

      <p>
        This application demonstrates authentication flow using
        React Router.
      </p>

      <Link to="/login">
        <button style={styles.button}>Go to Login</button>
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },

  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Homeee;