import { useEffect, useState } from "react";

function Jokes() {
  const [joke, setJoke] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_ten")
      .then((res) => res.json())
      .then((data) => setJoke(data))
      .catch((err) => console.log(err));
  }, []);

  const filtered =
    joke?.filter((j) =>
      j.setup.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <div className="card">
      <h2> Jokes</h2>

      <input
        type="text"
        placeholder="Search jokes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {filtered.length > 0
        ? filtered.map((j) => (
            <p key={j.id}>
              {j.setup} <b>{j.punchline}</b>
            </p>
          ))
        : joke && joke.map((j) => (
            <p key={j.id}>
              {j.setup} <b>{j.punchline}</b>
            </p>
          ))}
    </div>
  );
}

export default Jokes;