import type { Job } from "../types/job";

export const fetchRecommendations = async (
  query: string,
  topK: number
): Promise<Job[]> => {
  const response = await fetch("http://localhost:5000/recommend", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      top_k: topK,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch recommendations");
  }

  const data: Job[] = await response.json();
  return data;
};
