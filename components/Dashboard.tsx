import React, { useMemo, useState, useEffect } from 'react';
import { Loan, LoanStatus } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { generatePortfolioSummary } from '../services/geminiService';
import { TrendingUp, Users, AlertCircle, CheckCircle } from 'lucide-react';

interface DashboardProps {
  loans: Loan[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Dashboard: React.FC<DashboardProps> = ({ loans }) => {
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    // Generate AI summary only on mount to save tokens
    const fetchSummary = async () => {
        setLoadingSummary(true);
        const summary = await generatePortfolioSummary(loans);
        setAiSummary(summary);
        setLoadingSummary(false);
    };
    fetchSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  const stats = useMemo(() => {
    const totalLoans = loans.length;
    const activeLoans = loans.filter(l => l.status === LoanStatus.APPROVED).length;
    const totalLent = loans
      .filter(l => l.status === LoanStatus.APPROVED || l.status === LoanStatus.PAID)
      .reduce((sum, loan) => sum + loan.amount, 0);
    const pendingAmount = loans
      .filter(l => l.status === LoanStatus.PENDING)
      .reduce((sum, loan) => sum + loan.amount, 0);

    return { totalLoans, activeLoans, totalLent, pendingAmount };
  }, [loans]);

  const statusData = useMemo(() => {
    const counts = loans.reduce((acc, loan) => {
      acc[loan.status] = (acc[loan.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.keys(counts).map(status => ({
      name: status,
      value: counts[status]
    }));
  }, [loans]);

  const amountByMonthData = useMemo(() => {
     // Mocking monthly data based on request dates
     // In a real app, this would be more complex date aggregation
     const data = loans.slice(0, 10).map((l, i) => ({
        name: `Loan ${i+1}`,
        amount: l.amount,
        repaid: l.repayments.reduce((sum, r) => sum + r.amount, 0)
     }));
     return data;
  }, [loans]);

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-slate-800">Financial Overview</h2>
           <p className="text-slate-500">Track your lending performance and metrics.</p>
        </div>
        <div className="mt-4 md:mt-0 bg-indigo-50 border border-indigo-100 p-3 rounded-lg max-w-md">
            <h4 className="text-xs font-bold text-indigo-700 uppercase mb-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> AI Insight
            </h4>
            <p className="text-sm text-indigo-800 leading-snug">
                {loadingSummary ? "Generating market analysis..." : aiSummary}
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Volume Lent" value={`$${stats.totalLent.toLocaleString()}`} icon={DollarSignIcon} color="bg-emerald-500" />
        <StatCard title="Active Loans" value={stats.activeLoans} icon={Users} color="bg-blue-500" />
        <StatCard title="Pending Volume" value={`$${stats.pendingAmount.toLocaleString()}`} icon={AlertCircle} color="bg-amber-500" />
        <StatCard title="Total Requests" value={stats.totalLoans} icon={CheckCircle} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-96">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Loan Status Distribution</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Loans vs Repayments</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={amountByMonthData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" hide />
                <YAxis />
                <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="amount" name="Loan Amount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="repaid" name="Repaid Amount" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple Icon component for the StatCard to avoid extra imports
const DollarSignIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);

export default Dashboard;
