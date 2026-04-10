import axios from 'axios';

export default async function handler(req, res) {
  // Use the API key from environment variables (Make sure to add it to Vercel dashboard!)
  const API_KEY = process.env.VITE_NEWS_API_KEY;

  try {
    const response = await axios.get(`https://newsapi.org/v2/top-headlines?category=business&language=en&apiKey=${API_KEY}`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ error: error.message });
  }
}
