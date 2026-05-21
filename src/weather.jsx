import { useEffect, useState } from "react";

function Weather() {

  const [city, setCity] = useState("London");
  const [inputCity, setInputCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {

    const controller = new AbortController();

    async function fetchWeather() {

      try {

        setLoading(true);

        const response = await fetch(
          `https://wttr.in/${city}?format=j1`,
          {
            signal: controller.signal,
          }
        );

        const data = await response.json();

        setWeather(data.current_condition[0]);

      } catch (error) {

        if (error.name !== "AbortError") {
          console.log("Error:", error);
        }

      } finally {
        setLoading(false);
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };

  }, [city]);

  const handleSearch = () => {

    if (inputCity.trim() !== "") {
      setCity(inputCity);
    }

  };

  return (
    <div style={styles.container}>

      <h1>Weather Dashboard</h1>

      <div style={styles.searchBox}>

        <input
          type="text"
          placeholder="Enter city"
          value={inputCity}
          onChange={(e) => setInputCity(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSearch} style={styles.button}>
          Search
        </button>

      </div>

      {loading && <p>Loading...</p>}

      {weather && (

        <div style={styles.card}>

          <h2>{city}</h2>

          <h3>{weather.temp_C}°C</h3>

          <p>{weather.weatherDesc[0].value}</p>

        </div>

      )}

    </div>
  );
}

const styles = {

  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },

  searchBox: {
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    width: "200px",
    marginRight: "10px",
  },

  button: {
    padding: "10px 20px",
    cursor: "pointer",
  },

  card: {
    width: "300px",
    margin: "auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
  },

};

export default Weather;