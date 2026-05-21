import { useEffect, useState } from "react";

function StopWatch() {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {

    let timer;

    if (isRunning) {

      timer = setInterval(() => {

        setTime((prevTime) => prevTime + 1);

      }, 1000);

    }

    return () => {
      clearInterval(timer);
    };

  }, [isRunning]);

  const handleStart = () => {

    setTime(0);
    setIsRunning(true);
    setIsPaused(false);

  };

  const handleStop = () => {

    setIsRunning(false);
    setIsPaused(false);
    setTime(0);

  };

  const handlePause = () => {

    setIsRunning(false);
    setIsPaused(true);

  };

  const handleResume = () => {

    setIsRunning(true);
    setIsPaused(false);

  };

  return (

    <div style={styles.container}>

      <h1>Stopwatch</h1>

      <h2>{time} Seconds</h2>

      <div style={styles.buttonContainer}>

        <button onClick={handleStart} style={styles.button}>
          Start
        </button>

        <button onClick={handleStop} style={styles.button}>
          Stop
        </button>

        <button onClick={handlePause} style={styles.button}>
          Pause
        </button>

        <button
          onClick={handleResume}
          style={styles.button}
          disabled={!isPaused}
        >
          Resume
        </button>

      </div>

    </div>

  );
}

const styles = {

  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial",
  },

  buttonContainer: {
    marginTop: "20px",
  },

  button: {
    padding: "10px 20px",
    margin: "10px",
    cursor: "pointer",
    fontSize: "16px",
  },

};

export default StopWatch;