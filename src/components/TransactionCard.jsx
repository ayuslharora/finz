import { FiEdit, FiTrash2, FiRepeat, FiList, FiDollarSign } from 'react-icons/fi';
import { useCurrency } from '../hooks/useCurrency';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

const TransactionCard = ({ transaction, onDelete }) => {
  const { formatCurrency } = useCurrency();
  const isExpense = transaction.type === 'expense';
  
  return (
    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-5 rounded-2xl shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:border-white/10 transition-all group overflow-hidden relative">
      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b opacity-50 
        ${isExpense ? 'from-rose-500 to-rose-400' : 'from-emerald-500 to-emerald-400'}"></div>
      
      <div className="flex justify-between items-center pl-2">
        <div className="flex items-center space-x-4">
          <div className={`p-3.5 rounded-xl flex items-center justify-center shadow-inner border border-white/5 bg-white/5 ${isExpense ? 'text-rose-400 bg-rose-500/10' : 'text-emerald-400 bg-emerald-500/10'}`}>
            {isExpense ? <FiList className="text-xl" /> : <FiDollarSign className="text-xl" />}
          </div>
          <div>
            <h3 className="font-bold text-slate-100 flex items-center space-x-2 text-lg">
              <span>{transaction.title}</span>
              {transaction.recurring && <span className="bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 p-1 rounded-md"><FiRepeat className="text-xs" title="Recurring" /></span>}
            </h3>
            <div className="flex items-center mt-1 text-sm font-medium text-slate-400 space-x-3">
              <span className="bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md text-slate-300">{transaction.category}</span>
              <span>{format(new Date(transaction.date), 'MMM dd, yyyy')}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end space-y-2">
          <span className={`font-black tracking-tight text-xl drop-shadow-md ${isExpense ? 'text-rose-400' : 'text-emerald-400'}`}>
            {isExpense ? '-' : '+'}{formatCurrency(transaction.amount)}
          </span>
          <div className="flex space-x-1 text-slate-500 opacity-80 group-hover:opacity-100 transition-opacity">
            <Link to={`/transactions/edit/${transaction.id}`} className="hover:text-indigo-400 hover:bg-white/10 rounded-lg p-2 transition-all">
              <FiEdit />
            </Link>
            <button onClick={() => onDelete(transaction.id)} className="hover:text-rose-400 hover:bg-rose-500/20 rounded-lg p-2 transition-all">
              <FiTrash2 />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
