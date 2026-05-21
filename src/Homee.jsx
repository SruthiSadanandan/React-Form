// src/Home.jsx

import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Homee() {

  const {
    theme,
    lightTheme,
    darkTheme
  } = useContext(ThemeContext);

  return (

    <div
      style={{
        backgroundColor:
          theme === "light"
            ? "white"
            : "black",

        color:
          theme === "light"
            ? "black"
            : "white",

        height: "100vh",
        padding: "20px",
        transition: "0.5s"
      }}
    >

      <h1>
        {theme.toUpperCase()} THEME
      </h1>

      <button
        onClick={lightTheme}
        style={{
          marginRight: "10px",
          padding: "10px"
        }}
      >
        Light Theme
      </button>

      <button
        onClick={darkTheme}
        style={{
          padding: "10px"
        }}
      >
        Dark Theme
      </button>

    </div>
  );
}

export default Homee;