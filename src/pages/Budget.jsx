import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useFinanceContext } from '../hooks/useFinanceContext';
import { toast } from 'react-toastify';
import BudgetCard from '../components/BudgetCard';

const schema = yup.object({
  budgetAmount: yup.number().transform(value => (isNaN(value) ? undefined : value)).required('Budget limit is required').positive('Budget must be positive')
}).required();

const Budget = () => {
  const { budget, updateBudget } = useFinanceContext();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      budgetAmount: budget || ''
    }
  });

  const onSubmit = (data) => {
    updateBudget(data.budgetAmount);
    toast.success('Budget updated successfully!');
  };

  const clearBudget = () => {
    updateBudget(0);
    reset({ budgetAmount: '' });
    toast.info('Budget cleared');
  };

  return (
    <div className="max-w-5xl mx-auto pb-10 animate-fade-in fade-in-up">
      <header className="mb-12 pt-4 text-center">
        <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">Budget Planning</h1>
        <p className="text-indigo-200 mt-2 font-medium drop-shadow-sm text-lg">Set a monthly limit to keep your spending in check.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="bg-slate-900/40 backdrop-blur-2xl p-6 sm:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl shadow-black/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-[80px] opacity-60 -translate-y-1/2 translate-x-1/2 pointer-events-none transition-all"></div>
          
          <div className="mb-10 relative z-10">
             <div className="w-16 h-16 bg-white/5 border border-white/10 backdrop-blur-md text-indigo-300 rounded-2xl flex items-center justify-center mb-6 shadow-inner drop-shadow-lg text-2xl">
               <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             </div>
             <h2 className="text-3xl font-black text-white tracking-tight mb-3 drop-shadow-md">Configure Target</h2>
             <p className="text-slate-300 font-medium text-lg drop-shadow-sm leading-relaxed">Set your spending limit for the current month. We'll track your daily progress.</p>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 relative z-10">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-widest drop-shadow-md">Monthly Limit Amount</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center justify-center pointer-events-none text-slate-400 font-bold text-xl drop-shadow-md">₹</div>
                <input 
                  type="number" 
                  step="0.01" 
                  {...register('budgetAmount')} 
                  className="block w-full pl-12 pr-6 py-5 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-400/50 shadow-inner transition-all font-black text-white text-2xl placeholder-slate-500" 
                  placeholder="0.00" 
                />
              </div>
              {errors.budgetAmount && <p className="text-rose-400 text-sm mt-3 font-bold drop-shadow-sm">{errors.budgetAmount.message}</p>}
            </div>

            <div className="pt-4 flex items-center space-x-4">
              <button type="submit" className="flex-1 bg-indigo-600/90 hover:bg-indigo-500 backdrop-blur-md border border-white/10 text-white py-5 rounded-2xl font-black transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_25px_rgba(79,70,229,0.6)] active:scale-95 text-lg hover:-translate-y-0.5">
                Save Limit
              </button>
              {budget > 0 && (
                <button type="button" onClick={clearBudget} className="px-6 py-5 font-bold text-rose-300 hover:text-white bg-white/5 hover:bg-rose-500/20 rounded-2xl transition-all border border-white/10 hover:border-rose-500/50 shrink-0 shadow-inner">
                  Reset
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="lg:sticky lg:top-28 space-y-8">
          <BudgetCard />
          <div className="bg-emerald-500/20 backdrop-blur-2xl border border-emerald-400/30 p-6 sm:p-8 rounded-3xl text-emerald-100 text-base font-medium shadow-[0_0_30px_rgba(16,185,129,0.15)] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/20 rounded-full filter blur-2xl opacity-80 -translate-y-1/2 translate-x-1/2 pointer-events-none transition-all"></div>
             <span className="font-black flex items-center mb-3 text-emerald-300 text-xl drop-shadow-md"><svg className="w-6 h-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Budgeting Tip</span>
             Try applying the <strong className="text-white drop-shadow-md bg-emerald-500/40 px-2 py-0.5 rounded-md mx-1">50/30/20</strong> rule: 50% for absolute needs, 30% for wants, and 20% for savings or paying off debt.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budget;
