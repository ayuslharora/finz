import axios from 'axios';

const NEWS_URL = 'https://gnews.io/api/v4/search';

export default async function handler(req, res) {
  const apiKey = process.env.GNEWS_API_KEY?.trim();

  if (!apiKey) {
    console.error('GNEWS_API_KEY is not set');
    return res.status(503).json({ error: 'News service is not configured' });
  }

  try {
    const response = await axios.get(NEWS_URL, {
      params: { q: 'finance', lang: 'en', max: 5 },
      headers: { 'X-Api-Key': apiKey },
      timeout: 8000,
    });
    // Cache at the edge so page views do not use up the daily request quota.
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');
    return res.status(200).json(response.data);
  } catch (error) {
    console.error('GNews request failed', error.response?.status, error.response?.data?.errors ?? error.message);
    return res.status(502).json({ error: 'Could not load news' });
  }
}
