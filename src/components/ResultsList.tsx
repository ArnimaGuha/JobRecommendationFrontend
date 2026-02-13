import React from "react";
import type { Job } from "../types/job";
import JobCard from "./JobCard";

interface ResultsListProps {
  jobs: Job[];
  loading: boolean;
  error: boolean;
}

const ResultsList: React.FC<ResultsListProps> = ({
  jobs,
  loading,
  error,
}) => {
  if (loading) {
    return <p>Loading recommendations...</p>;
  }

  if (error) {
    return (
      <p style={{ color: "red" }}>
        Unable to fetch recommendations. Please try again.
      </p>
    );
  }

  if (!loading && jobs.length === 0) {
    return (
      <p>
        No matching jobs found. Try refining your query.
      </p>
    );
  }

  return (
    <div className="grid">
      {jobs.map((job, index) => (
        <JobCard key={index} job={job} />
      ))}
    </div>
  );
};

export default ResultsList;
