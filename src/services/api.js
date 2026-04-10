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
    
    // In local development, we call GNews directly because Vite doesn't run Vercel serverless functions by default.
    if (import.meta.env.DEV) {
      const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;
      response = await axios.get(`https://gnews.io/api/v4/search?q=finance&lang=en&max=5&apikey=${API_KEY}`);
    } else {
      // In production, we call our Vercel serverless function to keep the API key hidden.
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
    console.warn("Failed to fetch real news. Falling back to sample data.", error.message);
  }

  // Fallback for when news fetch fails
  return [
    { id: 1, title: 'Indian Markets Hit All-Time High Following Tech Earnings', source: 'Finance Daily', time: 'Today' },
    { id: 2, title: 'RBI announces new guidelines for digital payments and UPI', source: 'Economic Times', time: 'Yesterday' },
    { id: 3, title: '5 Strategies to Maximize Your Savings in 2026', source: 'Wealth Magazine', time: 'Yesterday' }
  ];
};
