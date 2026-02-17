import { useEffect, useState } from "react";

function Countries() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const filtered = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card">
      <h2>Countries</h2>

      <input
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {loading && <p className="loading">Loading...</p>}

      {filtered.slice(0, 10).map((country) => (
        <div key={country.name.common} style={{ marginBottom: "10px" }}>
          <img
            src={country.flags.png}
            alt={country.name.common}
            style={{ width: "50px", verticalAlign: "middle", marginRight: "10px" }}
          />
          <b>{country.name.common}</b> — Capital: {country.capital ? country.capital[0] : "N/A"}, Region: {country.region}, Population: {country.population.toLocaleString()}
        </div>
      ))}
    </div>
  );
}

export default Countries;