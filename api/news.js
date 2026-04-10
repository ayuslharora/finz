import axios from 'axios';

export default async function handler(req, res) {
  const API_KEY = process.env.VITE_GNEWS_API_KEY;

  try {
    const response = await axios.get(`https://gnews.io/api/v4/search?q=finance&lang=en&max=5&apikey=${API_KEY}`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({ error: error.message });
  }
}
