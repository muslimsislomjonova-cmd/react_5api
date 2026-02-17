import { useEffect, useState } from "react";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("panda");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    setLoading(true);
    fetch(`https://www.omdbapi.com/?s=${search}&apikey=3e658e50`)
      .then((res) => res.json())
      .then((data) => {
        if (data.Search) {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [search]);

  return (
    <div className="card">
      <h2> Movies</h2>

      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {loading ? (
        <p className="loading">Loading...</p>
      ) : movies.length > 0 ? (
        movies.slice(0, 5).map((movie) => (
          <p key={movie.imdbID}>
            {movie.Title} ({movie.Year})
          </p>
        ))
      ) : (
        <p>Not found</p>
      )}
    </div>
  );
}

export default Movies;