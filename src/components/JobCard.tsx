import React from "react";
import type { Job } from "../types/job";

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const skillsArray: string[] = job.skills
    .split(",")
    .map((skill) => skill.trim());

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>{job.title}</h3>
        <span className="badge">
          {Math.round(job.score * 100)}% Match
        </span>
      </div>

      <p style={{ margin: "0.5rem 0", color: "#6b7280" }}>
        {job.company} • {job.location}
      </p>

      <div>
        {skillsArray.map((skill, index) => (
          <span key={index} className="tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default JobCard;
