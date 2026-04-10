import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useCurrency } from '../hooks/useCurrency';

const COLORS = ['#818cf8', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#2dd4bf', '#f472b6', '#fb923c', '#94a3b8'];

const Charts = ({ transactions = [] }) => {
  const { formatCurrency } = useCurrency();
  
  const categoryData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += Number(t.amount);
      } else {
        acc.push({ name: t.category, value: Number(t.amount) });
      }
      return acc;
    }, [])
    .sort((a, b) => b.value - a.value);

  if (categoryData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-white/5 backdrop-blur-md rounded-2xl border border-dashed border-white/10">
        <svg className="w-12 h-12 text-slate-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
        <p className="text-slate-400 font-bold">No active expenses logged</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/80 backdrop-blur-xl text-slate-100 p-4 shadow-2xl rounded-2xl text-sm border border-white/10">
          <p className="font-bold mb-1 text-slate-400 uppercase tracking-widest text-xs drop-shadow-md">{payload[0].name}</p>
          <p className="font-black text-xl text-white drop-shadow-md">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            cx="50%"
            cy="50%"
            innerRadius={75}
            outerRadius={105}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
            cornerRadius={6}
          >
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.3))' }} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ paddingTop: '30px', fontSize: '14px', fontWeight: 'bold', color: '#cbd5e1', filter: 'drop-shadow(0px 2px 2px rgba(0,0,0,0.5))' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Charts;
