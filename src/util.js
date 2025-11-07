// Export the API_BASE_URL so components can use it
export const API_BASE_URL = "http://localhost:8000";

export async function createStory(theme) {
  const response = await fetch(`${API_BASE_URL}/api/stories/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ theme }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to create story");
  }
  
  return response.json();
}

export async function getJobStatus(jobId) {
  const response = await fetch(`${API_BASE_URL}/api/jobs/${jobId}`);
  
  if (!response.ok) {
    throw new Error("Failed to get job status");
  }
  
  return response.json();
}

export async function completeStory(storyId, choice) {
  const response = await fetch(
    `${API_BASE_URL}/api/stories/${storyId}/complete`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ choice }),
    }
  );
  
  if (!response.ok) {
    throw new Error("Failed to complete story");
  }
  
  return response.json();
}
