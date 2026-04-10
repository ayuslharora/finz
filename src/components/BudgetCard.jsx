import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import { Link } from 'react-router-dom';
import { FiEdit3 } from 'react-icons/fi';

const BudgetCard = () => {
  const { totalExpenses, remainingBudget, percentageUsed, isOverBudget, budget } = useBudget();
  const { formatCurrency } = useCurrency();

  return (
    <div className="bg-slate-900/40 backdrop-blur-2xl p-8 rounded-[2rem] shadow-2xl shadow-black/50 border border-white/10 relative overflow-hidden group">

      <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/30 transition-colors duration-700"></div>
      
      <div className="flex justify-between items-center mb-8 relative z-10">
        <h2 className="text-xl font-black text-slate-50 tracking-tight">Monthly Target</h2>
        <Link to="/budget" className="bg-white/5 border border-white/10 text-indigo-300 hover:bg-white/10 px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-1.5 transition-all shadow-inner hover:-translate-y-0.5">
          <FiEdit3 /> <span>Update</span>
        </Link>
      </div>
      
      {budget > 0 ? (
        <div className="relative z-10">
          <div className="flex justify-between text-sm mb-4 font-medium">
             <span className="text-slate-400">Spent <span className="font-bold text-slate-100 block text-lg mt-0.5 drop-shadow-md">{formatCurrency(totalExpenses)}</span></span>
             <span className="text-right text-slate-400">Remaining <span className={`font-bold block text-lg mt-0.5 drop-shadow-md ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>{formatCurrency(remainingBudget)}</span></span>
          </div>
          
          <div className="w-full bg-slate-950/80 border border-white/5 rounded-full h-4 mb-3 overflow-hidden shadow-inner flex relative">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ease-out shadow-[inset_0_1px_rgba(255,255,255,0.2)] ${isOverBudget ? 'bg-gradient-to-r from-rose-600 to-rose-400' : percentageUsed > 80 ? 'bg-gradient-to-r from-amber-600 to-amber-400' : 'bg-gradient-to-r from-indigo-600 to-indigo-400'}`} 
              style={{ width: `${Math.min(percentageUsed, 100)}%` }}
            ></div>
          </div>
          <div className="text-right text-sm text-slate-400 font-bold mt-2">
            <span className={isOverBudget ? 'text-rose-400 drop-shadow-md' : 'text-white drop-shadow-md'}>{percentageUsed}%</span> of {formatCurrency(budget)} Focus
          </div>
        </div>
      ) : (
        <div className="text-center py-8 bg-white/5 rounded-2xl border border-dashed border-white/10 backdrop-blur-sm">
          <div className="w-12 h-12 bg-white/10 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner text-indigo-300">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <p className="text-slate-300 font-bold mb-4">No budget configured</p>
          <Link to="/budget" className="bg-indigo-600/30 text-indigo-300 font-bold hover:bg-indigo-500/40 border border-indigo-400/30 transition-all px-6 py-2.5 rounded-xl text-sm inline-block shadow-lg hover:-translate-y-0.5">Set Target Limit</Link>
        </div>
      )}
    </div>
  );
};

export default BudgetCard;
