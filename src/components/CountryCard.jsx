function CountryCard({ data }) {
  return (
    <div className="card">
      <img className="flag" src={data.flags.png} alt="flag" />

      <h2>{data.name.common}</h2>

      <p><b>Capital:</b> {data.capital}</p>
      <p><b>Continent:</b> {data.region}</p>
      <p><b>Population:</b> {data.population.toLocaleString()}</p>

      <p><b>Currency:</b> 
        {Object.values(data.currencies)[0].name} - 
        {Object.values(data.currencies)[0].symbol}
      </p>

      <p><b>Common Languages:</b> {Object.values(data.languages).join(", ")}</p>

      <p><b>Borders:</b> {data.borders?.join(", ") || "None"}</p>

      <p><b>Area:</b> {data.area.toLocaleString()} km²</p>

      <p><b>Calling Code:</b> +{data.idd.root}{data.idd.suffixes[0]}</p>

      <p><b>Capital Coordinates:</b> {data.capitalInfo.latlng.join(", ")}</p>

      <p><b>Time Zones:</b> {data.timezones.join(", ")}</p>
    </div>
  );
}

export default CountryCard;
