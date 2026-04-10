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
    
    // NewsAPI blocks both frontend and backend queries on production for free tiers (returns 426).
    // In local development, direct requests still work perfectly.
    if (import.meta.env.DEV) {
      const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
      response = await axios.get(`https://newsapi.org/v2/top-headlines?category=business&language=en&apiKey=${API_KEY}`);
      
      if (response.data && response.data.articles) {
        return response.data.articles.slice(0, 5).map((article, index) => ({
          id: index,
          title: article.title,
          source: article.source.name,
          time: new Date(article.publishedAt).toLocaleDateString()
        }));
      }
    } else {
      console.log("Running in Production: Displaying dummy news because NewsAPI blocks free tier requests from cloud services.");
      return [
        { id: 1, title: 'Indian Markets Hit All-Time High Following Tech Earnings', source: 'Finance Daily', time: 'Today' },
        { id: 2, title: 'RBI announces new guidelines for digital payments and UPI', source: 'Economic Times', time: 'Yesterday' },
        { id: 3, title: '5 Strategies to Maximize Your Savings in 2026', source: 'Wealth Magazine', time: 'Yesterday' }
      ];
    }
  } catch (error) {
    console.warn("Failed to fetch real news. Falling back to sample data.", error.message);
  }

  // Fallback for when local dev NewsAPI call fails
  return [
    { id: 1, title: 'Indian Markets Hit All-Time High Following Tech Earnings', source: 'Finance Daily', time: 'Today' },
    { id: 2, title: 'RBI announces new guidelines for digital payments and UPI', source: 'Economic Times', time: 'Yesterday' },
    { id: 3, title: '5 Strategies to Maximize Your Savings in 2026', source: 'Wealth Magazine', time: 'Yesterday' }
  ];
};
