import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { MdBusiness } from 'react-icons/md';

const FIELDS = [
  { name:'name',    label:'Branch Name',  type:'text', placeholder:'e.g. Main Branch'       },
  { name:'city',    label:'City',         type:'select', options:['Lahore','Karachi','Islamabad','Multan','Faisalabad','Peshawar','Quetta'] },
  { name:'manager', label:'Manager Name', type:'text', placeholder:'e.g. Ahmed Ali'         },
  { name:'address', label:'Address',      type:'text', placeholder:'Full address'            },
  { name:'phone',   label:'Phone',        type:'text', placeholder:'0XX-XXXXXXX'            },
];

const HEADINGS = ['Branch ID','Name','City','Manager','Address','Phone'];
const KEYS     = ['id','name','city','manager','address','phone'];

const Branches = () => {
  const { branches, setBranches } = useContext(ContextAPI);
  const [search, setSearch]   = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [viewRow, setViewRow] = useState(null);

  const filtered = branches.filter(b =>
    Object.values(b).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const nextId = () => {
    const nums = branches.map(b => parseInt(b.id.split('-')[1]));
    return `BR-${String(Math.max(0,...nums)+1).padStart(2,'0')}`;
  };

  const handleAdd    = (form) => { setBranches(p => [...p, { ...form, id: nextId() }]); setAddOpen(false); };
  const handleEdit   = (form) => { setBranches(p => p.map(b => b.id === form.id ? form : b)); setEditRow(null); };
  const handleToggle = (row)  => {
    if (window.confirm(`Delete branch "${row.name}"? This cannot be undone.`))
      setBranches(p => p.filter(b => b.id !== row.id));
  };

  return (
    <PageLayout title="Branch Management" onAdd={() => setAddOpen(true)} addLabel="Add New Branch"
      addIcon={<MdBusiness size={16}/>} searchValue={search} onSearch={setSearch}>
      <DataTable data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onEdit={setEditRow} onToggle={handleToggle} />

      {addOpen && <FormModal title="Add New Branch" fields={FIELDS}
        onSave={handleAdd} onClose={() => setAddOpen(false)} />}
      {editRow && <FormModal title="Edit Branch" fields={FIELDS} initial={editRow}
        onSave={handleEdit} onClose={() => setEditRow(null)} />}
      {viewRow && (
        <Modal title="Branch Details" onClose={() => setViewRow(null)}>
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
export default Branches;
