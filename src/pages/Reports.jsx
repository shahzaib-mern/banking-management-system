import { useState } from 'react';
import { MdAssessment } from 'react-icons/md';
import { FaDownload } from 'react-icons/fa';

const reportCards = [
  { title:'Daily Transactions Report', desc:'Summary of all transactions processed today.',          key:'daily-transactions' },
  { title:'Monthly Revenue Report',    desc:'Revenue analysis for the current month.',               key:'monthly-revenue'    },
  { title:'Loan Report',               desc:'Detailed report of all active and pending loans.',      key:'loan-report'        },
  { title:'Customer Report',           desc:'Demographic and account analysis of customers.',        key:'customer-report'    },
];

const Reports = () => {
  const [form, setForm] = useState({ type:'transactions', dateFrom:'2024-01-01', dateTo:'2024-01-31', format:'pdf' });

  const handleGenerate = (key) => alert(`Generating "${key}" report...\nIn a full implementation this would download the file.`);
  const handleCustom = () => alert(`Generating custom ${form.type} report from ${form.dateFrom} to ${form.dateTo} as ${form.format.toUpperCase()}.`);

  return (
    <div className="mx-3 my-5 flex flex-col gap-6">
      {/* Report Cards */}
      <div className="bg-white rounded-xl shadow-lg px-6 py-7">
        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-border">
          <MdAssessment size={22} className="text-primary" />
          <h2 className="text-xl font-bold text-primary">Reports & Analytics</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {reportCards.map(r => (
            <div key={r.key} className="border border-border rounded-xl p-5 hover:shadow-md duration-200">
              <h3 className="font-bold text-primary mb-2">{r.title}</h3>
              <p className="text-sm text-gray mb-4">{r.desc}</p>
              <button onClick={() => handleGenerate(r.key)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">
                <FaDownload size={12}/> Generate Report
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Report Filter */}
      <div className="bg-white rounded-xl shadow-lg px-6 py-7">
        <h3 className="font-bold text-primary text-lg mb-6">Custom Report</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
          <div>
            <label className="text-sm font-semibold text-dark block mb-1">Report Type</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary">
              {['transactions','accounts','loans','customers'].map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-dark block mb-1">Date From</label>
            <input type="date" value={form.dateFrom} onChange={e => setForm(f => ({ ...f, dateFrom: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-semibold text-dark block mb-1">Date To</label>
            <input type="date" value={form.dateTo} onChange={e => setForm(f => ({ ...f, dateTo: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" />
          </div>
        </div>
        <div className="mb-5">
          <label className="text-sm font-semibold text-dark block mb-2">Format</label>
          <div className="flex gap-5">
            {['pdf','excel','csv'].map(f => (
              <label key={f} className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="radio" name="format" value={f} checked={form.format === f}
                  onChange={() => setForm(p => ({ ...p, format: f }))} />
                {f.toUpperCase()}
              </label>
            ))}
          </div>
        </div>
        <button onClick={handleCustom}
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">
          <MdAssessment size={16}/> Generate Custom Report
        </button>
      </div>
    </div>
  );
};
export default Reports;
