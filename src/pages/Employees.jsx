import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { MdBadge } from 'react-icons/md';

const FIELDS = [
  { name:'name',     label:'Full Name',  type:'text',   placeholder:'e.g. Sara Ahmed'        },
  { name:'role',     label:'Role',       type:'select', options:['Teller','Manager','Cashier','Analyst','Security','IT Support'] },
  { name:'branch',   label:'Branch',     type:'select', options:['Main Branch','Karachi Branch','Islamabad Branch'] },
  { name:'joinDate', label:'Join Date',  type:'date'                                         },
  { name:'status',   label:'Status',     type:'select', options:['active','inactive']        },
];

const HEADINGS = ['Employee ID','Name','Role','Branch','Status','Join Date'];
const KEYS     = ['id','name','role','branch','status','joinDate'];

const Employees = () => {
  const { employees, setEmployees } = useContext(ContextAPI);
  const [search, setSearch]   = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [viewRow, setViewRow] = useState(null);

  const filtered = employees.filter(e =>
    Object.values(e).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const nextId = () => {
    const nums = employees.map(e => parseInt(e.id.split('-')[1]));
    return `EMP-${String(Math.max(100,...nums)+1)}`;
  };

  const handleAdd    = (form) => { setEmployees(p => [...p, { ...form, id: nextId() }]); setAddOpen(false); };
  const handleEdit   = (form) => { setEmployees(p => p.map(e => e.id === form.id ? form : e)); setEditRow(null); };
  const handleToggle = (row)  => setEmployees(p => p.map(e => e.id === row.id
    ? { ...e, status: e.status === 'active' ? 'inactive' : 'active' } : e));

  return (
    <PageLayout title="Employees Management" onAdd={() => setAddOpen(true)} addLabel="Add New Employee"
      addIcon={<MdBadge size={16}/>} searchValue={search} onSearch={setSearch}>
      <DataTable data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onEdit={setEditRow} onToggle={handleToggle} />

      {addOpen && <FormModal title="Add New Employee" fields={FIELDS} initial={{ status:'active' }}
        onSave={handleAdd} onClose={() => setAddOpen(false)} />}
      {editRow && <FormModal title="Edit Employee" fields={FIELDS} initial={editRow}
        onSave={handleEdit} onClose={() => setEditRow(null)} />}
      {viewRow && (
        <Modal title="Employee Details" onClose={() => setViewRow(null)}>
          {KEYS.map(k => (
            <div key={k} className="flex justify-between py-2 border-b border-gray-light text-sm">
              <span className="font-semibold text-gray capitalize">{k}</span>
              <span className="text-dark">{viewRow[k]}</span>
            </div>
          ))}
        </Modal>
      )}
    </PageLayout>
  );
};
export default Employees;
