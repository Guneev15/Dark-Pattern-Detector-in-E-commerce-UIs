import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import {
  ShieldAlert,
  TrendingDown,
  Wallet,
  Sparkles,
  ArrowUpRight,
  RefreshCw,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Download
} from 'lucide-react';
import { MOCK_SPEND_CATEGORIES } from '../../data/mockData';

const MONTHLY_SPEND_DATA = [
  { month: 'May', spent: 18500, saved: 3200, trapsAvoided: 450 },
  { month: 'Jun', spent: 22400, saved: 4100, trapsAvoided: 620 },
  { month: 'Jul', spent: 16900, saved: 2900, trapsAvoided: 380 },
  { month: 'Aug', spent: 28300, saved: 5800, trapsAvoided: 890 },
  { month: 'Sep', spent: 14200, saved: 2450, trapsAvoided: 290 },
  { month: 'Oct (Current)', spent: 14700, saved: 3100, trapsAvoided: 610 }
];

const RECENT_SPEND_LOGS = [
  {
    id: 'sp-1',
    item: 'Apple iPhone 16 (128GB)',
    store: 'Amazon',
    date: 'Oct 08, 2026',
    amount: 72999,
    saved: 7000,
    trapPrevented: 'Pre-selected ₹2,499 screen protection unchecked',
    trapSeverity: 'high'
  },
  {
    id: 'sp-2',
    item: 'Grocery Basket (Atta, Oil, Milk)',
    store: 'BigBasket',
    date: 'Oct 11, 2026',
    amount: 638,
    saved: 124,
    trapPrevented: 'Caught hidden ₹40 surge handling charge',
    trapSeverity: 'medium'
  },
  {
    id: 'sp-3',
    item: 'Gourmet Dinner Delivery',
    store: 'Swiggy',
    date: 'Oct 12, 2026',
    amount: 480,
    saved: 150,
    trapPrevented: 'Auto-applied coupon SWIGGYIT + skipped confirmshaming tip',
    trapSeverity: 'low'
  },
  {
    id: 'sp-4',
    item: 'Sony WH-1000XM5 Headphones',
    store: 'Croma',
    date: 'Sep 29, 2026',
    amount: 26990,
    saved: 3000,
    trapPrevented: 'Alerted: Artificial "Only 1 Left" fake urgency countdown',
    trapSeverity: 'high'
  }
];

export const SpendLensView: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState<'6m' | '3m' | '1m'>('6m');
  const [isSyncing, setIsSyncing] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);

  const totalSpent = MOCK_SPEND_CATEGORIES.reduce((acc, c) => acc + c.amount, 0);
  const totalSaved = 21550;
  const trapsAvoidedTotal = 3240;

  const handleSimulateSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setShowSyncModal(false);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-in fade-in duration-300">
      {/* Page Title & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
              <Sparkles className="w-3.5 h-3.5" />
              ShopShield Intelligence
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              <ShieldAlert className="w-3 h-3" />
              Shield Active
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Spend Lens & Stealth Charge Detector
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track your online purchasing footprint across 100+ stores, uncover hidden surge charges, and monitor money saved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSyncModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:border-[#5855E5] text-slate-700 text-sm font-semibold rounded-xl shadow-xs transition-colors"
          >
            <RefreshCw className={`w-4 h-4 text-slate-500 ${isSyncing ? 'animate-spin text-[#5855E5]' : ''}`} />
            Sync Shopping Accounts
          </button>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#5855E5] hover:bg-[#4744cc] text-white text-sm font-semibold rounded-xl shadow-xs transition-colors">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* 4 Key Highlight Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Tracked Spend</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-[#5855E5]">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            ₹{totalSpent.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <span className="text-emerald-600 font-semibold">14 orders</span> across 6 platforms
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-200 bg-emerald-50/20 shadow-xs">
          <div className="flex items-center justify-between text-emerald-800 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Savings Achieved</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-700">
            ₹{totalSaved.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-emerald-700 mt-1">
            Via price drops + auto-applied coupons
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/20 shadow-xs">
          <div className="flex items-center justify-between text-amber-800 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Dark Pattern Traps Blocked</span>
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-700">
            ₹{trapsAvoidedTotal.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-amber-700 mt-1">
            Hidden warranties, fees & forced add-ons
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Protected Orders</span>
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">100%</div>
          <p className="text-xs text-slate-500 mt-1">
            Zero sneaky checkouts slipped past shield
          </p>
        </div>
      </div>

      {/* Two Column Visual Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Category Distribution */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Category Breakdown</h2>
              <p className="text-xs text-slate-500">Distribution of shopping expenses</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={MOCK_SPEND_CATEGORIES}
                  dataKey="amount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={50}
                  paddingAngle={4}
                >
                  {MOCK_SPEND_CATEGORIES.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Spent']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
            {MOCK_SPEND_CATEGORIES.map((cat) => (
              <div key={cat.category} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-700 font-medium">{cat.category}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900">₹{cat.amount.toLocaleString('en-IN')}</span>
                  <span className="text-slate-400 font-mono w-8 text-right">{cat.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Monthly Spend & Traps Bar Graph */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">Monthly Spending vs Traps Defended</h2>
              <p className="text-xs text-slate-500">Compare monthly expenses against money safeguarded</p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-200 p-0.5 text-xs font-semibold bg-slate-50">
              <button
                onClick={() => setSelectedRange('6m')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  selectedRange === '6m' ? 'bg-white text-[#5855E5] shadow-xs' : 'text-slate-600'
                }`}
              >
                6 Months
              </button>
              <button
                onClick={() => setSelectedRange('3m')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  selectedRange === '3m' ? 'bg-white text-[#5855E5] shadow-xs' : 'text-slate-600'
                }`}
              >
                3 Months
              </button>
              <button
                onClick={() => setSelectedRange('1m')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  selectedRange === '1m' ? 'bg-white text-[#5855E5] shadow-xs' : 'text-slate-600'
                }`}
              >
                1 Month
              </button>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_SPEND_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" tickLine={false} axisLine={{ stroke: '#cbd5e1' }} tick={{ fontSize: 11 }} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `₹${val / 1000}k`}
                  tick={{ fontSize: 11 }}
                />
                <RechartsTooltip
                  formatter={(val: any, name: any) => {
                    const label = name === 'spent' ? 'Total Spent' : name === 'saved' ? 'Deal Savings' : 'Sneak Traps Saved';
                    return [`₹${Number(val).toLocaleString('en-IN')}`, label];
                  }}
                />
                <Legend
                  formatter={(value) => (value === 'spent' ? 'Spent' : value === 'saved' ? 'Deal Savings' : 'Trap Traps Defended')}
                />
                <Bar dataKey="spent" fill="#5855E5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saved" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="trapsAvoided" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-800">ShopShield AI Insight:</strong> Your electronics expenditures peaked during festival sales, but our automated Price History alert kept you from paying 14% artificially marked-up base prices.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity & Shield Interventions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Protected Transactions</h2>
            <p className="text-xs text-slate-500">Every checkout analyzed for hidden fees, bait-and-switch pricing, and auto-add opt-outs.</p>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Real-time Shield Protection
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-semibold text-xs uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-6">Product / Order</th>
                <th className="py-3 px-6">Store</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Total Paid</th>
                <th className="py-3 px-6">Savings</th>
                <th className="py-3 px-6">Dark Pattern Intervention</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {RECENT_SPEND_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900">
                    {log.item}
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-800">
                      {log.store}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-xs text-slate-500">
                    {log.date}
                  </td>
                  <td className="py-4 px-6 font-bold text-slate-900">
                    ₹{log.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-4 px-6 font-bold text-emerald-600">
                    +₹{log.saved.toLocaleString('en-IN')}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${
                        log.trapSeverity === 'high' ? 'bg-red-500' : log.trapSeverity === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                      <span className="text-xs text-slate-700 font-medium">
                        {log.trapPrevented}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sync Accounts Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5855E5]/10 flex items-center justify-center text-[#5855E5]">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Sync Shopping Accounts</h3>
                <p className="text-xs text-slate-500">Zero credentials stored. Read-only invoice parsing.</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Connect with Google or import past Amazon & Flipkart invoices to calculate lifetime stealth charges prevented by ShopShield AI.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleSimulateSync}
                disabled={isSyncing}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors disabled:opacity-50"
              >
                {isSyncing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Parsing Amazon & Flipkart Order History...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Sync via Google Shopping Receipts
                  </>
                )}
              </button>
              <button
                onClick={() => setShowSyncModal(false)}
                className="w-full py-2 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
