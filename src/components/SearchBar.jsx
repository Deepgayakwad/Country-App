import { useState } from "react";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search Country..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={() => onSearch(input)}>Search</button>
    </div>
  );
}

export default SearchBar;
