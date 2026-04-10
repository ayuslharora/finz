import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useFinanceContext } from '../hooks/useFinanceContext';
import { toast } from 'react-toastify';

const schema = yup.object({
  title: yup.string().required('Title is required').max(50, 'Title is too long'),
  amount: yup.number().transform(value => (isNaN(value) ? undefined : value)).required('Amount is required').positive('Amount must be positive'),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  notes: yup.string(),
  recurring: yup.boolean()
}).required();

const categoriesObject = {
  expense: ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Other'],
  income: ['Salary', 'Freelance', 'Investments', 'Gifts', 'Other']
};

const AddTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions, addTransaction, updateTransaction } = useFinanceContext();
  
  const isEditing = Boolean(id);
  const transactionToEdit = isEditing ? transactions.find(t => t.id === id) : null;

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false
    }
  });

  const selectedType = watch('type');

  useEffect(() => {
    if (isEditing && transactionToEdit) {
      setValue('title', transactionToEdit.title);
      setValue('amount', transactionToEdit.amount);
      setValue('type', transactionToEdit.type);
      setTimeout(() => setValue('category', transactionToEdit.category), 0);
      setValue('date', transactionToEdit.date);
      setValue('notes', transactionToEdit.notes || '');
      setValue('recurring', transactionToEdit.recurring || false);
    } else if (isEditing && !transactionToEdit) {
      toast.error('Transaction not found');
      navigate('/transactions');
    }
  }, [isEditing, transactionToEdit, setValue, navigate]);

  const onSubmit = (data) => {
    if (isEditing) {
      updateTransaction(id, data);
      toast.success('Transaction updated successfully');
    } else {
      addTransaction(data);
      toast.success('Transaction added successfully');
    }
    navigate('/transactions');
  };

  return (
    <div className="max-w-2xl mx-auto pb-10 animate-fade-in fade-in-up">
      <header className="mb-10 pt-4 text-center">
        <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">{isEditing ? 'Edit Transaction' : 'New Transaction'}</h1>
        <p className="text-indigo-200 mt-2 font-medium drop-shadow-sm text-lg">{isEditing ? 'Update your financial record' : 'Add a new income or expense to your tracker'}</p>
      </header>

      <div className="bg-slate-900/40 backdrop-blur-2xl p-6 sm:p-12 rounded-[2.5rem] border border-white/10 relative overflow-hidden shadow-2xl shadow-black/50">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full filter blur-[80px] opacity-60 -translate-y-1/2 translate-x-1/2 pointer-events-none transition-all"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/10 rounded-full filter blur-[80px] opacity-60 translate-y-1/2 -translate-x-1/2 pointer-events-none transition-all"></div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-7 relative z-10">
          
          <div className="flex bg-white/5 backdrop-blur-md p-2 rounded-2xl border border-white/10 shadow-inner">
            <button type="button" onClick={() => setValue('type', 'expense')} className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider rounded-xl transition-all ${selectedType === 'expense' ? 'bg-rose-500/20 shadow-sm text-rose-300 border border-rose-500/30 drop-shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>Expense</button>
            <button type="button" onClick={() => setValue('type', 'income')} className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider rounded-xl transition-all ${selectedType === 'income' ? 'bg-emerald-500/20 shadow-sm text-emerald-300 border border-emerald-500/30 drop-shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>Income</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-widest drop-shadow-md">Amount</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center justify-center pointer-events-none text-slate-400 font-bold text-lg drop-shadow-md">₹</div>
                <input type="number" step="0.01" {...register('amount')} className="block w-full pl-10 pr-4 py-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-400/50 shadow-inner transition-all font-bold text-white text-xl placeholder-slate-500" placeholder="0.00" />
              </div>
              {errors.amount && <p className="text-rose-400 text-xs mt-2 font-bold drop-shadow-sm">{errors.amount.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-widest drop-shadow-md">Date</label>
              <input type="date" {...register('date')} className="block w-full px-5 py-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-400/50 shadow-inner transition-all font-bold text-white" />
              {errors.date && <p className="text-rose-400 text-xs mt-2 font-bold drop-shadow-sm">{errors.date.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-widest drop-shadow-md">Title</label>
            <input type="text" {...register('title')} className="block w-full px-5 py-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-400/50 shadow-inner transition-all font-bold text-white placeholder-slate-500 text-lg" placeholder="e.g. Grocery Shopping or Salary" />
            {errors.title && <p className="text-rose-400 text-xs mt-2 font-bold drop-shadow-sm">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-widest drop-shadow-md">Category</label>
            <div className="relative">
              <select {...register('category')} className="block w-full px-5 py-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-400/50 shadow-inner transition-all font-bold text-white appearance-none text-lg">
                 <option value="" disabled className="text-slate-500 bg-slate-900">Select a category</option>
                 {categoriesObject[selectedType].map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-400">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            {errors.category && <p className="text-rose-400 text-xs mt-2 font-bold drop-shadow-sm">{errors.category.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-widest drop-shadow-md">Notes (Optional)</label>
            <textarea {...register('notes')} rows="3" className="block w-full px-5 py-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-400/50 shadow-inner transition-all font-medium text-white resize-none placeholder-slate-500" placeholder="Any additional details..."></textarea>
          </div>

          <div className="flex items-center space-x-4 pt-4 bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-inner">
            <input type="checkbox" id="recurring" {...register('recurring')} className="h-6 w-6 text-indigo-500 bg-slate-900/50 border-white/20 rounded-md focus:ring-indigo-500 focus:ring-offset-slate-900 cursor-pointer shadow-inner" />
            <label htmlFor="recurring" className="text-base font-bold text-slate-200 cursor-pointer flex-1 drop-shadow-md">Mark as recurring monthly transaction</label>
          </div>

          <div className="pt-8 border-t border-white/10 flex items-center justify-end space-x-6">
            <button type="button" onClick={() => navigate(-1)} className="px-6 py-4 text-sm font-bold text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all">Cancel</button>
            <button type="submit" className="bg-indigo-600/90 hover:bg-indigo-500 backdrop-blur-md border border-white/10 text-white px-10 py-4 rounded-xl font-black transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_25px_rgba(79,70,229,0.6)] active:scale-95 text-lg hover:-translate-y-0.5">
              {isEditing ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
