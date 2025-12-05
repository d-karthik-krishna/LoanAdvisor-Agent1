import React, { useState } from 'react';

interface LoginProps {
  onLogin: (data: {
    name: string;
    phone: string;
    language: string;
    monthlyIncome?: string;
    existingEmi?: string;
    cibilScore?: string;
  }) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [language, setLanguage] = useState('en');
  
  // Financial fields
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [existingEmi, setExistingEmi] = useState('');
  const [cibilScore, setCibilScore] = useState('');
  const [showFinancials, setShowFinancials] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim() && name.trim()) {
      onLogin({
        name,
        phone,
        language,
        monthlyIncome,
        existingEmi,
        cibilScore
      });
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="max-w-xl w-full text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-6 tracking-tight">Welcome to LoanAdvisor Agent</h1>
        <p className="text-slate-600 text-lg md:text-xl mb-4 leading-relaxed max-w-2xl mx-auto">
          Your trusted partner for personalized loan advice. Get an instant evaluation and AI-powered insights to secure your financial future.
        </p>
        <p className="text-xs text-slate-400 mt-4">
          By proceeding, you agree to our terms and that we may store your basic financial info for advisory purposes.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-xl border border-blue-100 p-8 w-full max-w-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Get Started</h2>
        <p className="text-slate-500 mb-6 text-sm">Enter your details and preferred language to begin.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="e.g., John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="e.g., 9876543210"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Preferred Language</label>
            <div className="relative">
                <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                >
                <option value="en">English</option>
                <option value="hi">Hindi (हिंदी)</option>
                <option value="kn">Kannada (ಕನ್ನಡ)</option>
                <option value="te">Telugu (తెలుగు)</option>
                <option value="ta">Tamil (தமிழ்)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
          </div>

          <div className="pt-1">
            <button 
                type="button"
                onClick={() => setShowFinancials(!showFinancials)}
                className="text-blue-600 text-sm font-medium flex items-center hover:text-blue-800 focus:outline-none transition-colors"
            >
                <span className="mr-1 text-lg">{showFinancials ? '−' : '+'}</span> 
                {showFinancials ? 'Hide Financial Details' : 'Add Financial Details (Optional)'}
            </button>
          </div>

          {showFinancials && (
            <div className="bg-slate-50 p-4 rounded-lg space-y-3 border border-slate-200 animate-fade-in-down">
                <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Monthly Income (₹)</label>
                    <input 
                        type="number" 
                        value={monthlyIncome} 
                        onChange={e => setMonthlyIncome(e.target.value)} 
                        className="w-full px-3 py-2 rounded border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                        placeholder="e.g. 50000" 
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Current Monthly EMIs (₹)</label>
                    <input 
                        type="number" 
                        value={existingEmi} 
                        onChange={e => setExistingEmi(e.target.value)} 
                        className="w-full px-3 py-2 rounded border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                        placeholder="e.g. 12000" 
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">CIBIL Score (300-900)</label>
                    <div className="relative">
                        <select 
                            value={cibilScore} 
                            onChange={e => setCibilScore(e.target.value)} 
                            className="w-full px-3 py-2 rounded border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
                        >
                            <option value="">Select Score Range</option>
                            <option value="750-900">Excellent (750 - 900)</option>
                            <option value="700-749">Good (700 - 749)</option>
                            <option value="650-699">Average (650 - 699)</option>
                            <option value="300-649">Poor (300 - 649)</option>
                            <option value="unknown">Don't Know</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                            <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>
                </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-3.5 rounded-lg transition-colors shadow-lg shadow-blue-200 mt-2"
          >
            Start Evaluation
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;