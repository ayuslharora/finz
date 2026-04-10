import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';

const Transactions = () => {
  const { 
    transactions, 
    deleteTransaction,
    setFilterQuery,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    sortBy, setSortBy,
    sortOrder, setSortOrder
  } = useTransactions();

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc'); 
    }
  };

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return <span className="text-slate-500 ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity"><FiArrowDown /></span>;
    return sortOrder === 'asc' ? <FiArrowUp className="ml-1.5 text-indigo-300 drop-shadow-md" /> : <FiArrowDown className="ml-1.5 text-indigo-300 drop-shadow-md" />;
  };

  return (
    <div className="pb-10 animate-fade-in fade-in-up">
      <header className="mb-8 pt-4">
        <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">All Transactions</h1>
        <p className="text-indigo-200 mt-2 font-medium drop-shadow-sm text-lg">Manage and filter your entire financial history.</p>
      </header>

      <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-white/10 mb-8 shadow-2xl shadow-black/20">
        <SearchBar onSearch={setFilterQuery} />
        <Filters 
          category={filterCategory} setCategory={setFilterCategory}
          type={filterType} setType={setFilterType}
        />
        

        <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/10 mt-2">
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 drop-shadow-md">Sort By:</span>
           <button onClick={() => toggleSort('date')} className={`group flex items-center text-sm font-bold cursor-pointer px-4 pt-2.5 pb-2 rounded-xl transition-all shadow-inner ${sortBy === 'date' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/40' : 'text-slate-200 hover:bg-white/10 bg-white/5 border border-white/10 hover:border-white/20'}`}>
              Date <SortIcon field="date" />
           </button>
           <button onClick={() => toggleSort('amount')} className={`group flex items-center text-sm font-bold cursor-pointer px-4 pt-2.5 pb-2 rounded-xl transition-all shadow-inner ${sortBy === 'amount' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/40' : 'text-slate-200 hover:bg-white/10 bg-white/5 border border-white/10 hover:border-white/20'}`}>
              Amount <SortIcon field="amount" />
           </button>
           <button onClick={() => toggleSort('category')} className={`group flex items-center text-sm font-bold cursor-pointer px-4 pt-2.5 pb-2 rounded-xl transition-all shadow-inner ${sortBy === 'category' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/40' : 'text-slate-200 hover:bg-white/10 bg-white/5 border border-white/10 hover:border-white/20'}`}>
              Category <SortIcon field="category" />
           </button>
        </div>
      </div>

      <div>
        {transactions.length > 0 ? (
          <div className="space-y-5">
            {transactions.map(t => (
              <TransactionCard key={t.id} transaction={t} onDelete={deleteTransaction} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-900/40 backdrop-blur-xl rounded-3xl border border-dashed border-white/20 shadow-2xl shadow-black/20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-6 shadow-inner border border-white/10">
              <svg className="w-10 h-10 text-slate-400 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">No transactions found</h3>
            <p className="text-indigo-200 max-w-sm mx-auto font-medium drop-shadow-sm text-lg">We couldn't find any financial records matching your current active filters or queries.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
