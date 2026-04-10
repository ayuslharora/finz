import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiPieChart, FiList, FiPlusCircle, FiDollarSign, FiBarChart2, FiMenu, FiX } from 'react-icons/fi';
import { useCurrency } from '../hooks/useCurrency';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { baseCurrency, changeCurrency } = useCurrency();
  
  const isActive = (path) => {
    if (path === '/transactions') {
      return location.pathname === '/transactions' ? "text-indigo-400 border-b-2 border-indigo-400/80" : "text-slate-400 hover:text-indigo-300";
    }
    return location.pathname.startsWith(path) ? "text-indigo-400 border-b-2 border-indigo-400/80" : "text-slate-400 hover:text-indigo-300";
  };
  
  return (
    <nav className="fixed top-0 w-full bg-slate-950/40 backdrop-blur-2xl shadow-lg z-50 border-b border-white/5">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="font-extrabold text-2xl bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent tracking-tight">Finz<span className="text-white">.</span></span>
          </div>
          
          <div className="flex space-x-3 sm:space-x-6 items-center font-medium text-sm">
            <div className="hidden md:flex space-x-8 h-16 items-center">
              <Link to="/dashboard" className={`flex items-center space-x-2 h-full px-1 transition-all duration-300 ${isActive('/dashboard')}`}>
                <FiPieChart className="text-lg" /> <span>Dashboard</span>
              </Link>
              <Link to="/transactions" className={`flex items-center space-x-2 h-full px-1 transition-all duration-300 ${isActive('/transactions')}`}>
                <FiList className="text-lg" /> <span>Transactions</span>
              </Link>
              <Link to="/budget" className={`flex items-center space-x-2 h-full px-1 transition-all duration-300 ${isActive('/budget')}`}>
                <FiDollarSign className="text-lg" /> <span>Budget</span>
              </Link>
              <Link to="/analytics" className={`flex items-center space-x-2 h-full px-1 transition-all duration-300 ${isActive('/analytics')}`}>
                <FiBarChart2 className="text-lg" /> <span>Analytics</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-3 sm:space-x-4 border-l pl-3 sm:pl-5 border-white/10">
              <select 
                value={baseCurrency}
                onChange={(e) => changeCurrency(e.target.value)}
                className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 text-indigo-100 text-sm rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 block p-2 font-bold cursor-pointer transition-colors shadow-inner outline-none appearance-none pr-8 relative"
              >
                <option value="USD" className="bg-slate-900 text-white">USD ($)</option>
                <option value="EUR" className="bg-slate-900 text-white">EUR (€)</option>
                <option value="GBP" className="bg-slate-900 text-white">GBP (£)</option>
                <option value="INR" className="bg-slate-900 text-white">INR (₹)</option>
                <option value="JPY" className="bg-slate-900 text-white">JPY (¥)</option>
              </select>

              <Link to="/transactions/new" className="bg-indigo-600/80 hover:bg-indigo-500/90 backdrop-blur-md border border-white/10 text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg flex items-center space-x-2 transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] font-bold hover:-translate-y-0.5">
                <FiPlusCircle className="text-lg" /> <span className="hidden sm:inline">Add</span>
              </Link>


              <button 
                className="md:hidden text-slate-200 hover:text-white p-2 rounded-lg bg-white/5 border border-white/10 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
              </button>
            </div>
          </div>
        </div>


        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-slate-950/95 backdrop-blur-3xl border-b border-white/10 shadow-2xl py-4 flex flex-col items-center space-y-2 animate-fade-in z-40">
            <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className={`w-full text-center py-4 flex items-center justify-center space-x-3 ${isActive('/dashboard') ? 'bg-white/5 text-indigo-300 border-l-4 border-indigo-400' : 'text-slate-300 hover:bg-white/5'}`}>
              <FiPieChart className="text-lg" /> <span>Dashboard</span>
            </Link>
            <Link to="/transactions" onClick={() => setIsMobileMenuOpen(false)} className={`w-full text-center py-4 flex items-center justify-center space-x-3 ${isActive('/transactions') ? 'bg-white/5 text-indigo-300 border-l-4 border-indigo-400' : 'text-slate-300 hover:bg-white/5'}`}>
              <FiList className="text-lg" /> <span>Transactions</span>
            </Link>
            <Link to="/budget" onClick={() => setIsMobileMenuOpen(false)} className={`w-full text-center py-4 flex items-center justify-center space-x-3 ${isActive('/budget') ? 'bg-white/5 text-indigo-300 border-l-4 border-indigo-400' : 'text-slate-300 hover:bg-white/5'}`}>
              <FiDollarSign className="text-lg" /> <span>Budget</span>
            </Link>
            <Link to="/analytics" onClick={() => setIsMobileMenuOpen(false)} className={`w-full text-center py-4 flex items-center justify-center space-x-3 ${isActive('/analytics') ? 'bg-white/5 text-indigo-300 border-l-4 border-indigo-400' : 'text-slate-300 hover:bg-white/5'}`}>
              <FiBarChart2 className="text-lg" /> <span>Analytics</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
