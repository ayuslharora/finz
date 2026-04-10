const Filters = ({ category, setCategory, type, setType }) => {
  const categories = ['All', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Other'];
  
  return (
    <div className="flex flex-col sm:flex-row gap-5 mb-8">
      <div className="flex-1">
        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider drop-shadow-md">Transaction Status</label>
        <div className="relative">
          <select 
            value={type} 
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-white/10 bg-white/5 backdrop-blur-md py-4 pl-5 pr-10 text-slate-200 rounded-2xl shadow-inner focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 appearance-none font-semibold cursor-pointer transition-all hover:bg-white/10"
          >
            <option value="All" className="bg-slate-900">All Transactions</option>
            <option value="Income" className="bg-slate-900">Income Only</option>
            <option value="Expense" className="bg-slate-900">Expenses Only</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
      <div className="flex-1">
        <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider drop-shadow-md">Categorization</label>
        <div className="relative">
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-white/10 bg-white/5 backdrop-blur-md py-4 pl-5 pr-10 text-slate-200 rounded-2xl shadow-inner focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500/50 appearance-none font-semibold cursor-pointer transition-all hover:bg-white/10"
          >
            {categories.map(c => <option key={c} value={c} className="bg-slate-900">{c === 'All' ? 'All Categories' : c}</option>)}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
