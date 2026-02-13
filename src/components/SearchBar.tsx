import React, { useState, type FormEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string, topK: number) => void;
  loading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading }) => {
  const [query, setQuery] = useState<string>("");
  const [topK, setTopK] = useState<number>(10);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query, topK);
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ marginBottom: "2rem" }}>
      <textarea
        className="textarea"
        placeholder="Enter your skills, experience, or desired role (e.g. Python, Spark, ETL pipelines)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div
        style={{
          marginTop: "1rem",
          display: "flex",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <select
          className="select"
          style={{ maxWidth: "120px" }}
          value={topK}
          onChange={(e) => setTopK(Number(e.target.value))}
        >
          <option value={5}>Top 5</option>
          <option value={10}>Top 10</option>
          <option value={20}>Top 20</option>
        </select>

        <button
          type="submit"
          className="button-primary"
          disabled={loading}
        >
          {loading ? "Searching..." : "Find Jobs"}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
