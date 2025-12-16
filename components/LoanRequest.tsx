import React, { useState } from 'react';
import { LoanStatus, Loan } from '../types';

interface LoanRequestProps {
  onSubmit: (loan: Omit<Loan, 'id' | 'status' | 'repayments' | 'requestDate'>) => void;
  onCancel: () => void;
}

const LoanRequest: React.FC<LoanRequestProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    applicantName: '',
    amount: 1000,
    termMonths: 12,
    interestRate: 5.5,
    reason: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="bg-blue-600 px-6 py-4">
        <h2 className="text-xl font-bold text-white">Request a New Loan</h2>
        <p className="text-blue-100 text-sm">Fill in the details below for approval.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Applicant Name</label>
          <input
            type="text"
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="John Doe"
            value={formData.applicantName}
            onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Loan Amount ($)</label>
            <input
              type="number"
              min="100"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Term (Months)</label>
            <select
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.termMonths}
              onChange={(e) => setFormData({ ...formData, termMonths: parseInt(e.target.value) })}
            >
              {[3, 6, 12, 24, 36, 48, 60].map(term => (
                <option key={term} value={term}>{term} Months</option>
              ))}
            </select>
          </div>
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Interest Rate (%)</label>
            <input
              type="number"
              step="0.1"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={formData.interestRate}
              onChange={(e) => setFormData({ ...formData, interestRate: parseFloat(e.target.value) })}
            />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Purpose of Loan</label>
          <textarea
            required
            rows={4}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
            placeholder="Describe why you need this loan..."
            value={formData.reason}
            onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          />
        </div>

        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-lg shadow-lg hover:shadow-xl transition transform active:scale-95"
          >
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoanRequest;
