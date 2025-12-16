import React, { useState } from 'react';
import { Loan, LoanStatus } from '../types';
import { generateLoanRiskReport } from '../services/geminiService';
import { Check, X, Trash2, Bot, Loader2 } from 'lucide-react';

interface AdminPanelProps {
  loans: Loan[];
  onUpdateStatus: (id: string, status: LoanStatus) => void;
  onDelete: (id: string) => void;
  onUpdateLoan: (updatedLoan: Loan) => void; // To save AI report back to state
}

const AdminPanel: React.FC<AdminPanelProps> = ({ loans, onUpdateStatus, onDelete, onUpdateLoan }) => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);

  const pendingLoans = loans.filter(l => l.status === LoanStatus.PENDING);
  const historyLoans = loans.filter(l => l.status !== LoanStatus.PENDING);

  const handleAnalyzeRisk = async (loan: Loan) => {
    if (loan.aiRiskAnalysis) return; // Already analyzed
    setAnalyzingId(loan.id);
    const report = await generateLoanRiskReport(loan);
    onUpdateLoan({ ...loan, aiRiskAnalysis: report });
    setAnalyzingId(null);
  };

  const StatusBadge = ({ status }: { status: LoanStatus }) => {
    const colors = {
      [LoanStatus.PENDING]: 'bg-amber-100 text-amber-800',
      [LoanStatus.APPROVED]: 'bg-emerald-100 text-emerald-800',
      [LoanStatus.REJECTED]: 'bg-red-100 text-red-800',
      [LoanStatus.PAID]: 'bg-blue-100 text-blue-800',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Pending Requests</h2>
        {pendingLoans.length === 0 ? (
           <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-500">
             No pending loan requests found.
           </div>
        ) : (
          <div className="grid gap-6">
            {pendingLoans.map(loan => (
              <div key={loan.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-start mb-4">
                   <div>
                     <h3 className="text-lg font-bold text-slate-800">{loan.applicantName}</h3>
                     <p className="text-sm text-slate-500">Requested: {new Date(loan.requestDate).toLocaleDateString()}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-2xl font-bold text-slate-900">${loan.amount.toLocaleString()}</p>
                     <p className="text-sm text-slate-600">{loan.termMonths} mo @ {loan.interestRate}%</p>
                   </div>
                </div>
                
                <div className="bg-slate-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-slate-700 italic">"{loan.reason}"</p>
                </div>

                {/* AI Analysis Section */}
                <div className="mb-6">
                    {!loan.aiRiskAnalysis ? (
                        <button 
                            onClick={() => handleAnalyzeRisk(loan)}
                            disabled={analyzingId === loan.id}
                            className="flex items-center text-xs font-semibold text-purple-600 hover:text-purple-700 disabled:opacity-50"
                        >
                           {analyzingId === loan.id ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Bot className="w-4 h-4 mr-1" />}
                           Generate AI Risk Assessment
                        </button>
                    ) : (
                        <div className="bg-purple-50 border border-purple-100 p-3 rounded-lg">
                            <h4 className="text-xs font-bold text-purple-800 flex items-center mb-1">
                                <Bot className="w-3 h-3 mr-1" /> AI Risk Analysis
                            </h4>
                            <p className="text-xs text-purple-900 whitespace-pre-line leading-relaxed">
                                {loan.aiRiskAnalysis}
                            </p>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-end space-x-3">
                  <button
                    onClick={() => onDelete(loan.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                    title="Delete Request"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onUpdateStatus(loan.id, LoanStatus.REJECTED)}
                    className="flex items-center px-4 py-2 border border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition font-medium"
                  >
                    <X className="w-4 h-4 mr-2" /> Reject
                  </button>
                  <button
                    onClick={() => onUpdateStatus(loan.id, LoanStatus.APPROVED)}
                    className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-md hover:shadow-lg transition font-medium"
                  >
                    <Check className="w-4 h-4 mr-2" /> Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Loan History</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
           <table className="w-full text-left text-sm">
             <thead className="bg-slate-50 border-b border-slate-200">
               <tr>
                 <th className="px-6 py-3 font-semibold text-slate-600">Applicant</th>
                 <th className="px-6 py-3 font-semibold text-slate-600">Amount</th>
                 <th className="px-6 py-3 font-semibold text-slate-600">Status</th>
                 <th className="px-6 py-3 font-semibold text-slate-600">Date</th>
                 <th className="px-6 py-3 font-semibold text-slate-600 text-right">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-100">
               {historyLoans.map(loan => (
                 <tr key={loan.id} className="hover:bg-slate-50 transition">
                   <td className="px-6 py-4 font-medium text-slate-900">{loan.applicantName}</td>
                   <td className="px-6 py-4">${loan.amount.toLocaleString()}</td>
                   <td className="px-6 py-4"><StatusBadge status={loan.status} /></td>
                   <td className="px-6 py-4 text-slate-500">{new Date(loan.requestDate).toLocaleDateString()}</td>
                   <td className="px-6 py-4 text-right">
                      <button onClick={() => onDelete(loan.id)} className="text-slate-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
           {historyLoans.length === 0 && (
              <div className="p-6 text-center text-slate-500 text-sm">No history available.</div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
