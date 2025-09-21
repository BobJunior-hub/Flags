import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function CountryList() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags")
      .then(res => res.json())
      .then(data => setCountries(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>🌍 Countries</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        gap: 16
      }}>
        {countries.map((c) => (
          <Link
            key={c.cca3}
            to={`/country/${c.name.common}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 8,
              textAlign: "center"
            }}>
              <img
                src={c.flags.png}
                alt={c.name.common}
                style={{ width: "100%", height: 100, objectFit: "cover" }}
              />
              <h3>{c.name.common}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}