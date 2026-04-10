import axios from 'axios';


const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest/';

export const fetchExchangeRates = async (baseCurrency = 'INR') => {
  try {
    const response = await axios.get(`${EXCHANGE_API_URL}${baseCurrency}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching rates", error);
    return null;
  }
};


export const fetchFinancialNews = async () => {

  try {
    let response;
    
    // NewsAPI blocks frontend requests on production (returns 426), so we use a Vercel proxy.
    // In local development, direct requests still work perfectly.
    if (import.meta.env.DEV) {
      const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
      response = await axios.get(`https://newsapi.org/v2/top-headlines?category=business&language=en&apiKey=${API_KEY}`);
    } else {
      response = await axios.get('/api/news');
    }

    if (response.data && response.data.articles) {

      return response.data.articles.slice(0, 5).map((article, index) => ({
        id: index,
        title: article.title,
        source: article.source.name,
        time: new Date(article.publishedAt).toLocaleDateString()
      }));
    }
  } catch (error) {
    console.warn("Failed to fetch real news (You probably need to add your API_KEY!). Falling back to sample data.", error.message);
  }

  return [
    { id: 1, title: 'Indian Markets Hit All-Time High Following Tech Earnings', source: 'Finance Daily', time: 'Today' },
    { id: 2, title: 'RBI announces new guidelines for digital payments and UPI', source: 'Economic Times', time: 'Yesterday' },
    { id: 3, title: '5 Strategies to Maximize Your Savings in 2026', source: 'Wealth Magazine', time: 'Yesterday' }
  ];
};
