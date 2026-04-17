
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Mock Designs Data
const DESIGNS = [
  { id: 'dashboard-1', title: 'Analytics Dashboard', desc: 'Modern SaaS monitoring UI', color: 'bg-blue-500', path: '/demo/dashboard' },
  { id: 'landing-1', title: 'Product Landing', desc: 'High-conversion sales page', color: 'bg-purple-500', path: '/demo/landing' },
  { id: 'app-1', title: 'Mobile App Concept', desc: 'Clean iOS-style interface', color: 'bg-green-500', path: '/demo/app' },
];

const Hub = () => (
  <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
    <header className="max-w-6xl mx-auto mb-12 text-center">
      <h1 className="text-5xl font-bold mb-4 tracking-tight">UI Design Hub</h1>
      <p className="text-slate-400 text-xl">Interactive gallery of professional interface designs</p>
    </header>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      {DESIGNS.map(d => (
        <div key={d.id} className="group relative bg-slate-800 rounded-3xl p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300 cursor-pointer">
          <div className={`w-full h-40 ${d.color} rounded-2xl mb-4 shadow-lg group-hover:scale-105 transition-transform duration-300`} />
          <h3 className="text-2xl font-semibold mb-2">{d.title}</h3>
          <p className="text-slate-400 mb-6">{d.desc}</p>
          <Link to={d.path} className="inline-block bg-white text-slate-900 px-6 py-2 rounded-full font-medium hover:bg-blue-500 hover:text-white transition-colors">
            Launch Demo →
          </Link>
        </div>
      ))}
    </div>
  </div>
);

const DemoDashboard = () => (
  <div className="min-h-screen bg-slate-50 flex">
    <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col">
      <div className="text-2xl font-bold mb-10">Admin Panel</div>
      <nav className="space-y-4 flex-1">
        <div className="p-3 bg-blue-600 rounded-lg cursor-pointer">Overview</div>
        <div className="p-3 hover:bg-slate-800 rounded-lg cursor-pointer transition">Analytics</div>
        <div className="p-3 hover:bg-slate-800 rounded-lg cursor-pointer transition">Settings</div>
      </nav>
      <Link to="/" className="text-slate-400 hover:text-white text-sm">← Back to Hub</Link>
    </aside>
    <main className="flex-1 p-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Interactive Dashboard</h2>
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm border text-sm font-medium">Fri, Apr 17 2026</div>
      </div>
      <div className="grid grid-cols-3 gap-6 mb-10">
        {[ {l: 'Total Users', v: '12,450', c: 'text-blue-600'}, {l: 'Revenue', v: '$45,200', c: 'text-green-600'}, {l: 'Churn Rate', v: '2.4%', c: 'text-red-600'} ].map(s => (
          <div key={s.l} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="text-slate-500 text-sm mb-1">{s.l}</div>
            <div className={`text-3xl font-bold ${s.c}`}>{s.v}</div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition border-b last:border-0 border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200" />
                <span className="text-slate-700">User #{i} performed an action</span>
              </div>
              <span className="text-slate-400 text-xs">2h ago</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/demo/dashboard" element={<DemoDashboard />} />
        <Route path="*" element={<Hub />} />
      </Routes>
    </Router>
  );
}

export default App;
