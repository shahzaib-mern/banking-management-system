import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { FaUserPlus } from 'react-icons/fa';

const FIELDS = [
  { name:'name',  label:'Full Name',    type:'text',   placeholder:'e.g. Ali Khan'          },
  { name:'cnic',  label:'CNIC',         type:'text',   placeholder:'XXXXX-XXXXXXX-X'        },
  { name:'phone', label:'Phone',        type:'text',   placeholder:'03XX-XXXXXXX'           },
  { name:'email', label:'Email',        type:'text',   placeholder:'email@example.com'      },
  { name:'city',  label:'City',         type:'select', options:['Lahore','Karachi','Islamabad','Multan','Faisalabad','Peshawar','Quetta'] },
  { name:'status',label:'Status',       type:'select', options:['active','inactive']        },
];

const HEADINGS = ['Customer ID','Name','CNIC','Phone','Email','City','Status'];
const KEYS     = ['id','name','cnic','phone','email','city','status'];

const Customers = () => {
  const { customers, setCustomers } = useContext(ContextAPI);
  const [search,  setSearch]  = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [viewRow, setViewRow] = useState(null);

  const filtered = customers.filter(c =>
    Object.values(c).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const nextId = () => {
    const nums = customers.map(c => parseInt(c.id.split('-')[1]));
    return `CUST-${String(Math.max(0,...nums)+1).padStart(3,'0')}`;
  };

  const handleAdd = (form) => {
    setCustomers(prev => [...prev, { ...form, id: nextId() }]);
    setAddOpen(false);
  };

  const handleEdit = (form) => {
    setCustomers(prev => prev.map(c => c.id === form.id ? form : c));
    setEditRow(null);
  };

  const handleToggle = (row) => {
    setCustomers(prev => prev.map(c => c.id === row.id
      ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' }
      : c
    ));
  };

  return (
    <PageLayout
      title="Customers Management"
      onAdd={() => setAddOpen(true)}
      addLabel="Add New Customer"
      addIcon={<FaUserPlus size={14}/>}
      searchValue={search}
      onSearch={setSearch}
    >
      <DataTable
        data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onEdit={setEditRow} onToggle={handleToggle}
      />

      {addOpen && (
        <FormModal title="Add New Customer" fields={FIELDS} initial={{ status:'active' }}
          onSave={handleAdd} onClose={() => setAddOpen(false)} />
      )}

      {editRow && (
        <FormModal title="Edit Customer" fields={FIELDS} initial={editRow}
          onSave={handleEdit} onClose={() => setEditRow(null)} />
      )}

      {viewRow && (
        <Modal title="Customer Details" onClose={() => setViewRow(null)}>
          {KEYS.filter(k => k !== 'actions').map(k => (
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
export default Customers;
