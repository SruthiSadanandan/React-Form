import { Navigate, useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const isAuth = localStorage.getItem("isAuth");

  // Conditional Navigation
  if (!isAuth) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {

    localStorage.removeItem("isAuth");

    navigate("/login");
  };

  return (
    <div style={styles.container}>

      <h1>Dashboard Page</h1>

      <p>Welcome Admin! You have successfully logged in.</p>

      <button style={styles.button} onClick={handleLogout}>
        Logout
      </button>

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

export default Dashboard;