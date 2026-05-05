import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { FaPlusCircle } from 'react-icons/fa';

const FIELDS = [
  { name:'customer',  label:'Customer Name', type:'text',   placeholder:'e.g. Ali Khan'      },
  { name:'type',      label:'Account Type',  type:'select', options:['Savings','Current','Fixed Deposit'] },
  { name:'balance',   label:'Initial Balance ($)', type:'number', placeholder:'e.g. 5000'   },
  { name:'openDate',  label:'Open Date',     type:'date'                                     },
  { name:'status',    label:'Status',        type:'select', options:['active','inactive']    },
];

const HEADINGS = ['Account No','Customer','Type','Balance','Status','Open Date'];
const KEYS     = ['accountNo','customer','type','balance','status','openDate'];

const Accounts = () => {
  const { accounts, setAccounts } = useContext(ContextAPI);
  const [search,  setSearch]  = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [viewRow, setViewRow] = useState(null);

  const filtered = accounts.filter(a =>
    Object.values(a).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const nextId = () => {
    const nums = accounts.map(a => parseInt(a.accountNo.split('-')[1]));
    return `ACC-${String(Math.max(0,...nums)+1).padStart(6,'0')}`;
  };

  const handleAdd  = (form) => { setAccounts(p => [...p, { ...form, accountNo: nextId() }]); setAddOpen(false); };
  const handleEdit = (form) => { setAccounts(p => p.map(a => a.accountNo === form.accountNo ? form : a)); setEditRow(null); };
  const handleToggle = (row) => setAccounts(p => p.map(a => a.accountNo === row.accountNo
    ? { ...a, status: a.status === 'active' ? 'inactive' : 'active' } : a));

  return (
    <PageLayout title="Accounts Management" onAdd={() => setAddOpen(true)} addLabel="Open New Account"
      addIcon={<FaPlusCircle size={14}/>} searchValue={search} onSearch={setSearch}>
      <DataTable data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onEdit={setEditRow} onToggle={handleToggle} />

      {addOpen && <FormModal title="Open New Account" fields={FIELDS} initial={{ status:'active', balance:0 }}
        onSave={handleAdd} onClose={() => setAddOpen(false)} />}

      {editRow && <FormModal title="Edit Account" fields={FIELDS} initial={editRow}
        onSave={handleEdit} onClose={() => setEditRow(null)} />}

      {viewRow && (
        <Modal title="Account Details" onClose={() => setViewRow(null)}>
          {KEYS.map(k => (
            <div key={k} className="flex justify-between py-2 border-b border-gray-light text-sm">
              <span className="font-semibold text-gray capitalize">{k}</span>
              <span className="text-dark">{k === 'balance' ? `$${Number(viewRow[k]).toLocaleString()}` : viewRow[k]}</span>
            </div>
          ))}
        </Modal>
      )}
    </PageLayout>
  );
};
export default Accounts;
