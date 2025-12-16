import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Loan, LoanStatus, ViewState } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LoanRequest from './components/LoanRequest';
import AdminPanel from './components/AdminPanel';
import MyLoans from './components/MyLoans';

// Initial Dummy Data
const INITIAL_LOANS: Loan[] = [
  {
    id: 'l-101',
    applicantName: 'Alice Johnson',
    amount: 5000,
    termMonths: 24,
    interestRate: 4.5,
    reason: 'Home renovation project for kitchen',
    status: LoanStatus.APPROVED,
    requestDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    repayments: [
      { id: 'r-1', amount: 500, date: new Date().toISOString() },
      { id: 'r-2', amount: 500, date: new Date().toISOString() }
    ],
  },
  {
    id: 'l-102',
    applicantName: 'Bob Smith',
    amount: 1500,
    termMonths: 6,
    interestRate: 6.0,
    reason: 'Emergency car repair',
    status: LoanStatus.PENDING,
    requestDate: new Date().toISOString(),
    repayments: [],
  },
  {
    id: 'l-103',
    applicantName: 'Charlie Brown',
    amount: 10000,
    termMonths: 36,
    interestRate: 3.5,
    reason: 'Business expansion capital',
    status: LoanStatus.REJECTED,
    requestDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    repayments: [],
  }
];

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>('DASHBOARD');
  // Temporary State Management (In-Memory Database)
  const [loans, setLoans] = useState<Loan[]>(INITIAL_LOANS);

  // --- Actions ---

  const handleCreateLoan = (loanData: Omit<Loan, 'id' | 'status' | 'repayments' | 'requestDate'>) => {
    const newLoan: Loan = {
      ...loanData,
      id: `l-${Date.now()}`,
      status: LoanStatus.PENDING,
      requestDate: new Date().toISOString(),
      repayments: []
    };
    setLoans(prev => [newLoan, ...prev]);
    setView('MY_LOANS');
  };

  const handleUpdateStatus = (id: string, status: LoanStatus) => {
    setLoans(prev => prev.map(loan => 
      loan.id === id ? { ...loan, status } : loan
    ));
  };

  const handleDeleteLoan = (id: string) => {
    if(confirm('Are you sure you want to delete this loan record?')) {
        setLoans(prev => prev.filter(loan => loan.id !== id));
    }
  };

  const handleUpdateLoan = (updatedLoan: Loan) => {
    setLoans(prev => prev.map(loan => 
        loan.id === updatedLoan.id ? updatedLoan : loan
    ));
  };

  const handleRepayment = (loanId: string, amount: number) => {
    setLoans(prev => prev.map(loan => {
      if (loan.id !== loanId) return loan;

      const newRepayment = {
        id: `r-${Date.now()}`,
        amount,
        date: new Date().toISOString()
      };

      const updatedRepayments = [...loan.repayments, newRepayment];
      const totalRepaid = updatedRepayments.reduce((sum, r) => sum + r.amount, 0);
      
      // Auto-mark as paid if full amount covered
      let newStatus = loan.status;
      if (totalRepaid >= loan.amount) {
        newStatus = LoanStatus.PAID;
      }

      return {
        ...loan,
        repayments: updatedRepayments,
        status: newStatus
      };
    }));
  };

  // --- Render ---

  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard loans={loans} />;
      case 'REQUEST_LOAN':
        return (
          <LoanRequest 
            onSubmit={handleCreateLoan} 
            onCancel={() => setView('DASHBOARD')} 
          />
        );
      case 'MY_LOANS':
        return <MyLoans loans={loans} onRepay={handleRepayment} />;
      case 'ADMIN_PANEL':
        return (
          <AdminPanel 
            loans={loans} 
            onUpdateStatus={handleUpdateStatus} 
            onDelete={handleDeleteLoan}
            onUpdateLoan={handleUpdateLoan}
          />
        );
      default:
        return <Dashboard loans={loans} />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
