function Greetings() {

  const hour = new Date().getHours();

  let message = "";

  if (hour < 12) {

    message = "Good Morning";

  } else if (hour >= 12 && hour < 18) {

    message = "Good Afternoon";

  } else {

    message = "Good Evening";

  }

  return (

    <div style={styles.container}>

      <h1>{message}</h1>

      <p>Current Hour: {hour}</p>

    </div>

  );
}

const styles = {

  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial",
  },

};

export default Greetings;