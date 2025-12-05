import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CalculationResult } from '../types';

interface EmiResultProps {
  data: CalculationResult;
}

const COLORS = ['#3b82f6', '#1e293b']; // Blue-500, Slate-800

const EmiResult: React.FC<EmiResultProps> = ({ data }) => {
  const { loan_amount_requested, monthly_emi, loan_term_months, annual_interest_rate_percent } = data;
  
  const totalAmountPayable = monthly_emi * loan_term_months;
  const totalInterest = totalAmountPayable - loan_amount_requested;

  const chartData = [
    { name: 'Principal', value: loan_amount_requested },
    { name: 'Interest', value: parseFloat(totalInterest.toFixed(2)) },
  ];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 mt-2">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Loan Breakdown</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Stats */}
        <div className="space-y-3">
          <div className="flex justify-between p-2 bg-slate-50 rounded">
            <span className="text-slate-500 text-sm">Monthly EMI</span>
            <span className="font-bold text-blue-600 text-lg">{formatCurrency(monthly_emi)}</span>
          </div>
          <div className="flex justify-between p-2">
            <span className="text-slate-500 text-sm">Loan Amount</span>
            <span className="font-semibold text-slate-800">{formatCurrency(loan_amount_requested)}</span>
          </div>
          <div className="flex justify-between p-2">
            <span className="text-slate-500 text-sm">Interest Rate</span>
            <span className="font-semibold text-slate-800">{annual_interest_rate_percent}% p.a.</span>
          </div>
          <div className="flex justify-between p-2">
            <span className="text-slate-500 text-sm">Tenure</span>
            <span className="font-semibold text-slate-800">{loan_term_months} months</span>
          </div>
          <div className="flex justify-between p-2 bg-slate-50 rounded border-t border-slate-200">
            <span className="text-slate-500 text-sm">Total Payable</span>
            <span className="font-bold text-slate-900">{formatCurrency(totalAmountPayable)}</span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatCurrency(value)} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EmiResult;
