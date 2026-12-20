
const API_BASE_URL = "https://servicepulse-api.vercel.app/api/usage";

const request = async (path) => {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
};

export const usageApi = {
  services: () => request("/services"),

  quality: () => request("/quality"),

  dashboard: async (filters) => {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "all") {
        params.set(key, value);
      }
    });

    const query = params.toString()
      ? `?${params.toString()}`
      : "";

    const [summary, trend, breakdown] = await Promise.all([
      request(`/summary${query}`),
      request(`/trend${query}`),
      request(`/breakdown${query}`)
    ]);

    return {
      summary,
      trend: trend.data,
      services: breakdown.data
    };
  }
};
