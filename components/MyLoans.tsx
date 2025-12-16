import React, { useState } from 'react';
import { Loan, LoanStatus } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface MyLoansProps {
  loans: Loan[];
  onRepay: (loanId: string, amount: number) => void;
}

interface RepaymentCardProps {
  loan: Loan;
  onRepay: (loanId: string, amount: number) => void;
}

const RepaymentCard: React.FC<RepaymentCardProps> = ({ loan, onRepay }) => {
  const totalRepaid = loan.repayments.reduce((sum, r) => sum + r.amount, 0);
  const progress = Math.min((totalRepaid / loan.amount) * 100, 100);
  const isPaidOff = totalRepaid >= loan.amount;
  
  const [repayAmount, setRepayAmount] = useState<number>(0);

  const handleRepay = (e: React.FormEvent) => {
      e.preventDefault();
      if (repayAmount > 0) {
          onRepay(loan.id, repayAmount);
          setRepayAmount(0);
      }
  };

  const data = [
      { name: 'Repaid', value: totalRepaid },
      { name: 'Remaining', value: Math.max(0, loan.amount - totalRepaid) },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row gap-6">
      <div className="flex-1">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-bold text-slate-800">Loan #{loan.id.slice(0, 5)}</h3>
          <span className={`px-2 py-1 text-xs rounded-full font-bold ${isPaidOff ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
              {isPaidOff ? 'COMPLETED' : 'ACTIVE'}
          </span>
        </div>
        <p className="text-slate-500 mb-4">{loan.reason}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
          <div>
              <p className="text-slate-400">Total Amount</p>
              <p className="font-semibold text-slate-700">${loan.amount.toLocaleString()}</p>
          </div>
          <div>
              <p className="text-slate-400">Total Repaid</p>
              <p className="font-semibold text-emerald-600">${totalRepaid.toLocaleString()}</p>
          </div>
           <div>
              <p className="text-slate-400">Interest Rate</p>
              <p className="font-semibold text-slate-700">{loan.interestRate}%</p>
          </div>
           <div>
              <p className="text-slate-400">Remaining</p>
              <p className="font-semibold text-red-500">${Math.max(0, loan.amount - totalRepaid).toLocaleString()}</p>
          </div>
        </div>

        {!isPaidOff && (
            <form onSubmit={handleRepay} className="flex gap-2">
                <input 
                  type="number" 
                  min="1" 
                  max={loan.amount - totalRepaid}
                  placeholder="Amount"
                  className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-32 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={repayAmount || ''}
                  onChange={(e) => setRepayAmount(parseFloat(e.target.value))}
                />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                  Make Payment
                </button>
            </form>
        )}
      </div>

      <div className="w-full md:w-48 h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                  <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      startAngle={90}
                      endAngle={-270}
                      paddingAngle={5}
                      dataKey="value"
                  >
                      <Cell fill="#10b981" /> {/* Emerald for repaid */}
                      <Cell fill="#e2e8f0" /> {/* Slate-200 for remaining */}
                  </Pie>
              </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-xl font-bold text-slate-700">{Math.round(progress)}%</span>
              <span className="text-xs text-slate-400">Repaid</span>
          </div>
      </div>
    </div>
  );
};

const MyLoans: React.FC<MyLoansProps> = ({ loans, onRepay }) => {
  // Filter for approved loans to show repayment options
  const activeLoans = loans.filter(l => l.status === LoanStatus.APPROVED || l.status === LoanStatus.PAID);

  return (
    <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">My Active Loans</h2>
        {activeLoans.length === 0 ? (
            <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500">
                You have no active loans. Submit a request to get started.
            </div>
        ) : (
            <div className="grid gap-6">
                {activeLoans.map(loan => (
                    <RepaymentCard key={loan.id} loan={loan} onRepay={onRepay} />
                ))}
            </div>
        )}
    </div>
  );
};

export default MyLoans;