import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function CountryDetail() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then(res => res.json())
      .then(data => setCountry(data[0]))
      .catch(err => console.error(err));
  }, [name]);

  if (!country) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <Link to="/">⬅ Back</Link>
      <h1>{country.name.common}</h1>
      <img
        src={country.flags.png}
        alt={country.name.common}
        style={{ width: 300, border: "1px solid #ccc" }}
      />
      <ul style={{ marginTop: 20, lineHeight: "1.8" }}>
        <li><strong>Common:</strong> {country.name.common}</li>
        <li><strong>Official:</strong> {country.name.official}</li>
        <li><strong>Area:</strong> {country.area?.toLocaleString()} km²</li>
        <li><strong>Languages:</strong> {Object.values(country.languages || {}).join(", ")}</li>
        <li><strong>Timezones:</strong> {country.timezones?.join(", ")}</li>
      </ul>
    </div>
  );
}