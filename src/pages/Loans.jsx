import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { FaHandHoldingUsd } from 'react-icons/fa';

const FIELDS = [
  { name:'customer',    label:'Customer Name', type:'text',   placeholder:'e.g. Ali Khan'  },
  { name:'type',        label:'Loan Type',     type:'select', options:['Home Loan','Personal Loan','Car Loan','Business Loan'] },
  { name:'amount',      label:'Amount ($)',    type:'number', placeholder:'e.g. 50000'     },
  { name:'interest',    label:'Interest Rate (%)' , type:'number', placeholder:'e.g. 8'   },
  { name:'duration',    label:'Duration',      type:'select', options:['1 Year','2 Years','3 Years','5 Years','10 Years','15 Years','20 Years'] },
  { name:'appliedDate', label:'Applied Date',  type:'date'                                 },
];

const HEADINGS = ['Loan ID','Customer','Type','Amount','Interest','Duration','Status','Applied Date'];
const KEYS     = ['id','customer','type','amount','interest','duration','status','appliedDate'];

const Loans = () => {
  const { loans, setLoans } = useContext(ContextAPI);
  const [search, setSearch]   = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [viewRow, setViewRow] = useState(null);

  // EMI Calculator state
  const [emi, setEmi] = useState({ amount:50000, rate:8, tenure:10, result:null });

  const filtered = loans.filter(l =>
    Object.values(l).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const nextId = () => {
    const nums = loans.map(l => parseInt(l.id.split('-')[1]));
    return `LN-${String(Math.max(0,...nums)+1).padStart(3,'0')}`;
  };

  const handleAdd = (form) => { setLoans(p => [...p, { ...form, id: nextId(), status:'pending' }]); setAddOpen(false); };

  const handleToggle = (row) => {
    if (row.status === 'pending') {
      const action = window.confirm(`Approve loan ${row.id}?\n\nClick OK to Approve, Cancel to Reject.`);
      setLoans(p => p.map(l => l.id === row.id ? { ...l, status: action ? 'approved' : 'rejected' } : l));
    } else {
      setLoans(p => p.map(l => l.id === row.id ? { ...l, status: l.status === 'approved' ? 'rejected' : 'approved' } : l));
    }
  };

  const calcEMI = () => {
    const m = emi.rate / 12 / 100;
    const n = emi.tenure * 12;
    const monthly = emi.amount * m * Math.pow(1+m,n) / (Math.pow(1+m,n)-1);
    setEmi(e => ({ ...e, result: { monthly, total: monthly*n, interest: monthly*n - e.amount } }));
  };

  return (
    <PageLayout title="Loans Management" onAdd={() => setAddOpen(true)} addLabel="New Loan Application"
      addIcon={<FaHandHoldingUsd size={14}/>} searchValue={search} onSearch={setSearch}>
      <DataTable data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onToggle={handleToggle} />

      {/* EMI Calculator */}
      <div className="mt-8 p-6 bg-gray-light rounded-xl">
        <h3 className="font-bold text-primary mb-4">Loan EMI Calculator</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label:'Loan Amount ($)', key:'amount', val:emi.amount },
            { label:'Interest Rate (%)', key:'rate', val:emi.rate },
            { label:'Tenure (Years)', key:'tenure', val:emi.tenure },
          ].map(f => (
            <div key={f.key}>
              <label className="text-sm font-semibold text-dark block mb-1">{f.label}</label>
              <input type="number" value={f.val}
                onChange={e => setEmi(prev => ({ ...prev, [f.key]: Number(e.target.value) }))}
                className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" />
            </div>
          ))}
        </div>
        <button onClick={calcEMI} className="mt-4 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">
          Calculate EMI
        </button>
        {emi.result && (
          <div className="mt-4 text-sm font-semibold text-primary flex flex-col gap-1">
            <p>Monthly EMI: <span className="text-dark">${emi.result.monthly.toFixed(2)}</span></p>
            <p>Total Payment: <span className="text-dark">${emi.result.total.toFixed(2)}</span></p>
            <p>Total Interest: <span className="text-dark">${emi.result.interest.toFixed(2)}</span></p>
          </div>
        )}
      </div>

      {addOpen && <FormModal title="New Loan Application" fields={FIELDS}
        initial={{ appliedDate: new Date().toISOString().split('T')[0] }}
        onSave={handleAdd} onClose={() => setAddOpen(false)} />}

      {viewRow && (
        <Modal title="Loan Details" onClose={() => setViewRow(null)}>
          {KEYS.map(k => (
            <div key={k} className="flex justify-between py-2 border-b border-gray-light text-sm">
              <span className="font-semibold text-gray capitalize">{k}</span>
              <span className="text-dark">{k === 'amount' ? `$${Number(viewRow[k]).toLocaleString()}` : k === 'interest' ? `${viewRow[k]}%` : viewRow[k]}</span>
            </div>
          ))}
        </Modal>
      )}
    </PageLayout>
  );
};
export default Loans;
