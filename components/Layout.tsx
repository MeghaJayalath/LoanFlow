import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, PlusCircle, User, ShieldCheck, DollarSign } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => setView(view)}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-colors rounded-lg mb-1 ${
        currentView === view
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600'
      }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      {label}
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 flex items-center border-b border-slate-100">
          <div className="bg-blue-600 p-2 rounded-lg mr-3">
             <DollarSign className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-800">LoanFlow</span>
        </div>
        
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="mb-6">
            <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Overview
            </h3>
            <NavItem view="DASHBOARD" icon={LayoutDashboard} label="Dashboard" />
          </div>

          <div className="mb-6">
            <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Borrower
            </h3>
            <NavItem view="REQUEST_LOAN" icon={PlusCircle} label="Request Loan" />
            <NavItem view="MY_LOANS" icon={User} label="My Loans" />
          </div>

          <div>
            <h3 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Administrator
            </h3>
            <NavItem view="ADMIN_PANEL" icon={ShieldCheck} label="Admin Panel" />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100">
           <div className="bg-slate-50 rounded-lg p-4 text-xs text-slate-500">
              <p className="font-semibold mb-1">Demo Mode</p>
              <p>Data is stored locally in state.</p>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between">
           <div className="flex items-center">
             <DollarSign className="w-6 h-6 text-blue-600 mr-2" />
             <span className="font-bold text-slate-800">LoanFlow</span>
           </div>
           {/* Simple mobile menu toggle could go here, omitting for brevity in this test app */}
        </header>

        <div className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
