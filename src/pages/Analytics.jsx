import { useFinanceContext } from '../hooks/useFinanceContext';
import Charts from '../components/Charts';
import { useCurrency } from '../hooks/useCurrency';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

const Analytics = () => {
  const { transactions } = useFinanceContext();
  const { formatCurrency } = useCurrency();

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0);
  const netBalance = totalIncome - totalExpenses;

  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});
    
  let topCategory = 'None';
  let topAmount = 0;
  for (const [category, amount] of Object.entries(expensesByCategory)) {
    if (amount > topAmount) {
      topAmount = amount;
      topCategory = category;
    }
  }

  const comparisonData = [
    { name: 'Income', value: totalIncome, fill: '#34d399' }, 
    { name: 'Expenses', value: totalExpenses, fill: '#fb7185' } 
  ];

  return (
    <div className="space-y-8 animate-fade-in fade-in-up pb-10">
      <header className="mb-8 pt-4">
        <h1 className="text-4xl font-black text-white tracking-tight drop-shadow-md">Analytics & Insights</h1>
        <p className="text-indigo-200 mt-2 font-medium drop-shadow-sm text-lg">Deep dive into your financial habits and trends.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-xl shadow-black/20 group hover:bg-slate-900/50 hover:border-white/20 transition-all">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2 drop-shadow-sm">Total Income</p>
          <p className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight drop-shadow-md">{formatCurrency(totalIncome)}</p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-xl shadow-black/20 group hover:bg-slate-900/50 hover:border-white/20 transition-all">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2 drop-shadow-sm">Total Expenses</p>
          <p className="text-2xl sm:text-3xl font-black text-rose-400 tracking-tight drop-shadow-md">{formatCurrency(totalExpenses)}</p>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden shadow-xl shadow-black/20 group hover:bg-slate-900/50 hover:border-white/20 transition-all">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2 drop-shadow-sm">Net Balance</p>
          <p className={`text-2xl sm:text-3xl font-black tracking-tight drop-shadow-md ${netBalance >= 0 ? 'text-white' : 'text-rose-400'}`}>{formatCurrency(netBalance)}</p>
        </div>
        <div className="p-6 sm:p-8 rounded-3xl border border-indigo-400/30 relative overflow-hidden bg-indigo-500/20 backdrop-blur-xl shadow-[0_0_20px_rgba(79,70,229,0.15)] group hover:bg-indigo-500/30 transition-all">
          <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest mb-2 drop-shadow-sm">Top Category</p>
          <p className="text-2xl sm:text-3xl font-black text-white tracking-tight overflow-hidden text-ellipsis whitespace-nowrap drop-shadow-md" title={topCategory}>{topCategory}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-xl shadow-black/30">
          <h2 className="text-2xl font-black text-white mb-8 tracking-tight drop-shadow-md">Spending Breakdown</h2>
          <Charts transactions={transactions} />
        </div>
        
        <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-xl shadow-black/30">
          <div className="flex items-center space-x-2 mb-8">
            <h2 className="text-2xl font-black text-white tracking-tight drop-shadow-md">Income vs Expenses</h2>
          </div>
          <div className="h-72 w-full pr-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 0, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#cbd5e1', fontSize: 13, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} tickFormatter={(val) => `${val/1000}k`} />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(16px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', fontWeight: 'bold', color: '#f8fafc' }}
                  itemStyle={{color: '#f8fafc', fontWeight: '900', fontSize: '18px'}}
                  formatter={(value) => [formatCurrency(value), 'Amount']}
                />
                <Bar dataKey="value" radius={[12, 12, 0, 0]} barSize={90}>
                  {comparisonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} style={{ filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.3))' }} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
