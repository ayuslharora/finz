import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Budget from './pages/Budget';
import Analytics from './pages/Analytics';

function App() {
  return (
    <FinanceProvider>
      <Router>
        <div className="min-h-screen bg-[#0b0c10] text-slate-100 font-sans flex flex-col selection:bg-indigo-500/30 overflow-hidden relative">
          

          <div className="absolute top-0 -left-4 w-96 h-96 bg-indigo-600/30 rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob pointer-events-none"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob animation-delay-2000 pointer-events-none"></div>
          <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-emerald-600/20 rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob animation-delay-4000 pointer-events-none"></div>

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="grow container mx-auto px-4 py-8 mt-16 max-w-7xl">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/transactions/new" element={<AddTransaction />} />
                <Route path="/transactions/edit/:id" element={<AddTransaction />} />
                <Route path="/budget" element={<Budget />} />
                <Route path="/analytics" element={<Analytics />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
      <ToastContainer position="bottom-right" autoClose={3000} theme="dark" toastClassName="bg-slate-900/80 backdrop-blur-xl text-slate-200 border border-white/10 shadow-2xl rounded-xl" />
    </FinanceProvider>
  );
}

export default App;
