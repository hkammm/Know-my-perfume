
import { UserPreferences, PerfumeRecommendation } from "../types";

export const getPerfumeRecommendations = async (preferences: UserPreferences): Promise<PerfumeRecommendation[]> => {
  try {
    const resp = await fetch('/api/recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(preferences)
    });

    if (!resp.ok) {
      throw new Error('Failed to fetch recommendations from backend');
    }

    const results: PerfumeRecommendation[] = await resp.json();
    return results;
  } catch (err) {
    console.error('Backend fetch error', err);
    throw err;
  }
};
