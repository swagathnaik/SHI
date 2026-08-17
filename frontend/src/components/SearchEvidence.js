import React, { useState } from "react";
import { apiSearchEvidence } from "../api";

const SearchEvidence = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    setIsLoading(true);
    const res = await apiSearchEvidence(query);
    setResults(res);
    setIsLoading(false);
  };

  return (
    <div>
      <h2>Evidence Search</h2>
      <input
        type="text"
        placeholder="E.g. WhatsApp chats about money transfers"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button onClick={handleSearch} disabled={isLoading}>
        Search
      </button>
      {isLoading && <p>Loading...</p>}
      <ul>
        {results.map((item, idx) => (
          <li key={idx}>{item.content}</li>
        ))}
      </ul>
    </div>
  );
};

export default SearchEvidence;
