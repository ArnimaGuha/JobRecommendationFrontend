import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import ResultsList from "./components/ResultsList";
import { fetchRecommendations } from "./services/api";
import type { Job } from "./types/job";

const App: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const handleSearch = async (query: string, topK: number) => {
    try {
      setLoading(true);
      setError(false);
      const data = await fetchRecommendations(query, topK);
      setJobs(data);
    } catch (err) {
      setError(true);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ marginBottom: "0.5rem" }}>
          AI Job Recommender
        </h1>
        <p style={{ color: "#6b7280" }}>
          Find roles that match your skills using semantic search
        </p>
      </div>

      <SearchBar onSearch={handleSearch} loading={loading} />
      <ResultsList jobs={jobs} loading={loading} error={error} />
    </div>
  );
};

export default App;
