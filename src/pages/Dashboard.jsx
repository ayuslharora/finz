import { useState, useEffect } from 'react';
import { useFinanceContext } from '../hooks/useFinanceContext';
import { useCurrency } from '../hooks/useCurrency';
import { fetchFinancialNews } from '../services/api';
import BudgetCard from '../components/BudgetCard';
import Charts from '../components/Charts';
import TransactionCard from '../components/TransactionCard';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp } from 'react-icons/fi';

const Dashboard = () => {
  const { transactions, deleteTransaction } = useFinanceContext();
  const { formatCurrency, loading: ratesLoading } = useCurrency();
  const [news, setNews] = useState(null);

  useEffect(() => {
    const loadNews = async () => {
      const articles = await fetchFinancialNews();
      setNews(articles || []);
    };
    loadNews();
  }, []);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
    
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);
    
  const netBalance = totalIncome - totalExpenses;
  
  const recentTransactions = transactions.sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className={`space-y-8 animate-fade-in fade-in-up pb-10 ${ratesLoading ? 'opacity-70 transition-opacity' : 'transition-opacity duration-300'}`}>
      <header className="mb-8 pt-4">
        <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">Financial Overview</h1>
        <p className="text-indigo-200 mt-2 font-medium drop-shadow-sm text-lg">Welcome back! Here's what's happening with your money.</p>
      </header>
      

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-center relative overflow-hidden group hover:bg-slate-900/50 hover:border-white/20 transition-all shadow-xl shadow-black/20">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-bl-full z-0 transition-transform group-hover:scale-110 blur-xl"></div>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2 z-10 drop-shadow-sm">Net Balance</p>
          <p className={`text-4xl font-black z-10 tracking-tight drop-shadow-md ${netBalance >= 0 ? 'text-white' : 'text-rose-400'}`}>
            {formatCurrency(netBalance)}
          </p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-center relative overflow-hidden group hover:bg-slate-900/50 hover:border-white/20 transition-all shadow-xl shadow-black/20">
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-bl-full z-0 transition-transform group-hover:scale-110 blur-xl"></div>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2 z-10 drop-shadow-sm">Total Income</p>
          <p className="text-4xl font-black text-emerald-400 tracking-tight z-10 drop-shadow-md">+{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-center relative overflow-hidden group hover:bg-slate-900/50 hover:border-white/20 transition-all shadow-xl shadow-black/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 rounded-bl-full z-0 transition-transform group-hover:scale-110 blur-xl"></div>
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2 z-10 drop-shadow-sm">Total Expenses</p>
          <p className="text-4xl font-black text-rose-400 tracking-tight z-10 drop-shadow-md">-{formatCurrency(totalExpenses)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pt-4">

        <div className="xl:col-span-2 space-y-8">
          <BudgetCard />
          
          <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl shadow-black/20">
            <h2 className="text-xl font-bold text-white mb-8 tracking-tight drop-shadow-md">Spending by Category</h2>
            <Charts transactions={transactions} />
          </div>
        </div>
        

        <div className="space-y-8">

            <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl shadow-black/20">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-indigo-500/20 text-indigo-300 rounded-xl shadow-inner border border-indigo-500/30"><FiTrendingUp className="text-lg" /></div>
                <h2 className="text-lg font-bold text-white tracking-tight drop-shadow-md">Market News</h2>
              </div>
              <div className="space-y-4">
                {news?.length === 0 && (
                  <p className="text-sm text-slate-400">News is unavailable right now. Please check back later.</p>
                )}
                {news?.map(article => (
                  <div key={article.id} className="border-b border-white/5 last:border-0 pb-4 last:pb-0">
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="block font-bold text-slate-100 text-sm leading-snug mb-2 hover:text-indigo-300 transition-colors drop-shadow-sm">{article.title}</a>
                    <div className="flex justify-between items-center text-xs text-slate-400 font-medium tracking-wide">
                        <span>{article.source}</span>
                        <span>{article.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>


            <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-xl shadow-black/20">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-white tracking-tight drop-shadow-md">Recent Activity</h2>
                <Link to="/transactions" className="bg-white/5 border border-white/10 text-indigo-300 hover:text-white hover:bg-white/10 px-3 py-1.5 rounded-xl text-sm font-bold flex items-center group transition-all shadow-inner">
                View all <FiArrowRight className="ml-1.5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
            
            {recentTransactions.length > 0 ? (
                <div className="space-y-4 block sm:hidden xl:block">
                  {recentTransactions.slice(0,3).map(t => (
                      <TransactionCard key={t.id} transaction={t} onDelete={deleteTransaction} />
                  ))}
                </div>
            ) : (
                <div className="text-center py-10 bg-white/5 rounded-2xl border border-dashed border-white/10 backdrop-blur-md">
                <div className="w-14 h-14 bg-white/10 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                    <FiArrowRight className="text-slate-400 text-2xl -rotate-45" />
                </div>
                <h3 className="text-slate-200 font-bold text-base mb-1 drop-shadow-md">No past transactions</h3>
                <Link to="/transactions/new" className="bg-indigo-600/80 hover:bg-indigo-500/90 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] inline-block tracking-wide mt-3 text-sm border border-white/10 hover:-translate-y-0.5">
                    Add Transaction
                </Link>
                </div>
            )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
