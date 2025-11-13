import React, { useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!inputValue) return;
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_input: inputValue }),
      });
      const data = await response.json();
      setMovies(data.movies);
    } catch (error) {
      alert("Error fetching movies. Make sure backend is running.");
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}> Movie Recommendation</h1>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter movie type (action, romantic, funny...)"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={styles.input}
        />
        <button onClick={getRecommendations} style={styles.button}>
          {loading ? "Loading..." : "Get Movies"}
        </button>
      </div>

      <div style={styles.moviesContainer}>
        {movies.length > 0 && <h2>Recommended Movies:</h2>}
        <ul style={styles.list}>
          {movies.map((movie, index) => (
            <li key={index} style={styles.listItem}>
              {movie}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "50px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },
  title: {
    color: "#333",
    marginBottom: "30px",
  },
  inputContainer: {
    marginBottom: "30px",
  },
  input: {
    padding: "10px",
    width: "300px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    padding: "10px 20px",
    marginLeft: "10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  },
  moviesContainer: {
    marginTop: "20px",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  listItem: {
    backgroundColor: "#fff",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
  },
};

export default App;
