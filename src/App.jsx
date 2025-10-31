import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CountryCard from "./components/CountryCard";
import "./App.css";

function App() {
  const [countryData, setCountryData] = useState(null);

  const fetchCountry = async (country) => {
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
      const data = await res.json();
      setCountryData(data[0]);
    } catch (err) {
      alert("Country not found!");
    }
  };

  return (
    <div className="main-container">
      <SearchBar onSearch={fetchCountry} />
      {countryData && <CountryCard data={countryData} />}
    </div>
  );
}

export default App;


