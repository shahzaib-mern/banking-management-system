import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { MdCompareArrows } from 'react-icons/md';

const FIELDS = [
  { name:'accountNo', label:'Account No',  type:'text',   placeholder:'ACC-XXXXXX'       },
  { name:'type',      label:'Type',        type:'select', options:['Deposit','Withdrawal','Transfer'] },
  { name:'amount',    label:'Amount ($)',  type:'number', placeholder:'e.g. 1000'        },
  { name:'date',      label:'Date',        type:'date'                                   },
  { name:'status',    label:'Status',      type:'select', options:['success','pending','failed'] },
];

const HEADINGS = ['Transaction ID','Account No','Type','Amount','Date','Status'];
const KEYS     = ['id','accountNo','type','amount','date','status'];

const Transactions = () => {
  const { transactions, setTransactions } = useContext(ContextAPI);
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [viewRow, setViewRow] = useState(null);

  const filtered = transactions.filter(t =>
    Object.values(t).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const nextId = () => {
    const nums = transactions.map(t => parseInt(t.id.split('-')[1]));
    return `TXN-${String(Math.max(10000,...nums)+1)}`;
  };

  const handleAdd = (form) => { setTransactions(p => [...p, { ...form, id: nextId() }]); setAddOpen(false); };

  const handleToggle = (row) => {
    if (row.status !== 'pending') return alert('Only pending transactions can be cancelled.');
    if (window.confirm(`Cancel transaction ${row.id}?`))
      setTransactions(p => p.map(t => t.id === row.id ? { ...t, status:'failed' } : t));
  };

  return (
    <PageLayout title="Transactions Management" onAdd={() => setAddOpen(true)} addLabel="New Transaction"
      addIcon={<MdCompareArrows size={17}/>} searchValue={search} onSearch={setSearch}>
      <DataTable data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onToggle={handleToggle} />

      {addOpen && <FormModal title="New Transaction" fields={FIELDS}
        initial={{ status:'pending', date: new Date().toISOString().split('T')[0] }}
        onSave={handleAdd} onClose={() => setAddOpen(false)} />}

      {viewRow && (
        <Modal title="Transaction Details" onClose={() => setViewRow(null)}>
          {KEYS.map(k => (
            <div key={k} className="flex justify-between py-2 border-b border-gray-light text-sm">
              <span className="font-semibold text-gray capitalize">{k}</span>
              <span className="text-dark">{k === 'amount' ? `$${Number(viewRow[k]).toLocaleString()}` : viewRow[k]}</span>
            </div>
          ))}
        </Modal>
      )}
    </PageLayout>
  );
};
export default Transactions;
