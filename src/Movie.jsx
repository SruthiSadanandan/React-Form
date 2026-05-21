import { useState } from "react";

function Movie() {

  // Movie Data
  const moviesData = [
    {
      id: 1,
      title: "Leo",
      year: 2023,
      genre: "Action",
      rating: "8.2",
    },

    {
      id: 2,
      title: "Jailer",
      year: 2023,
      genre: "Action / Drama",
      rating: "8.5",
    },

    {
      id: 3,
      title: "Avengers Endgame",
      year: 2019,
      genre: "Superhero",
      rating: "9.0",
    },

    {
      id: 4,
      title: "Interstellar",
      year: 2014,
      genre: "Sci-Fi",
      rating: "8.9",
    },

    {
      id: 5,
      title: "Master",
      year: 2021,
      genre: "Action Thriller",
      rating: "7.8",
    },
  ];

  // State
  const [search, setSearch] = useState("");

  // Filter Movies
  const filteredMovies = moviesData.filter((movie) =>
    movie.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>

      <h1>Movie Search Application</h1>

      {/* Search Input */}

      <input
        type="text"
        placeholder="Search Movie..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={styles.input}
      />

      {/* Movie List */}

      <div style={styles.movieContainer}>

        {
          filteredMovies.length > 0 ? (

            filteredMovies.map((movie) => (

              <div key={movie.id} style={styles.card}>

                <h2>{movie.title}</h2>

                <p>
                  <strong>Year:</strong> {movie.year}
                </p>

                <p>
                  <strong>Genre:</strong> {movie.genre}
                </p>

                <p>
                  <strong>Rating:</strong> ⭐ {movie.rating}
                </p>

              </div>
            ))

          ) : (

            <h3>No Movies Found</h3>
          )
        }

      </div>

    </div>
  );
}

const styles = {
  container: {
    width: "80%",
    margin: "30px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },

  input: {
    width: "300px",
    padding: "10px",
    fontSize: "16px",
    marginBottom: "20px",
  },

  movieContainer: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },

  card: {
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 5px gray",
  },
};

export default Movie;