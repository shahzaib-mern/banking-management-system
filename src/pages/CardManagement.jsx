import { useContext, useState } from 'react';
import ContextAPI from '../services/ContextAPI';
import PageLayout from '../components/PageLayout';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import Modal from '../components/Modal';
import { MdCreditCard } from 'react-icons/md';

const FIELDS = [
  { name:'cardNo',  label:'Card Number (masked)', type:'text', placeholder:'**** **** **** XXXX' },
  { name:'type',    label:'Card Type',    type:'select', options:['Debit','Credit','Prepaid'] },
  { name:'account', label:'Linked Account', type:'text', placeholder:'ACC-XXXXXX'            },
  { name:'expiry',  label:'Expiry (MM/YY)', type:'text', placeholder:'MM/YY'                },
  { name:'status',  label:'Status',       type:'select', options:['active','blocked']        },
];

const HEADINGS = ['Card Number','Type','Linked Account','Expiry','Status'];
const KEYS     = ['cardNo','type','account','expiry','status'];

const CardManagement = () => {
  const { cards, setCards } = useContext(ContextAPI);
  const [search, setSearch]   = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [viewRow, setViewRow] = useState(null);

  const filtered = cards.filter(c =>
    Object.values(c).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  );

  const handleAdd    = (form) => { setCards(p => [...p, form]); setAddOpen(false); };
  const handleEdit   = (form) => { setCards(p => p.map(c => c.cardNo === form.cardNo ? form : c)); setEditRow(null); };
  const handleToggle = (row)  => setCards(p => p.map(c => c.cardNo === row.cardNo
    ? { ...c, status: c.status === 'active' ? 'blocked' : 'active' } : c));

  return (
    <PageLayout title="Card Management" onAdd={() => setAddOpen(true)} addLabel="Issue New Card"
      addIcon={<MdCreditCard size={16}/>} searchValue={search} onSearch={setSearch}>
      <DataTable data={filtered} headings={HEADINGS} keys={KEYS}
        onView={setViewRow} onEdit={setEditRow} onToggle={handleToggle} />

      {addOpen && <FormModal title="Issue New Card" fields={FIELDS} initial={{ status:'active' }}
        onSave={handleAdd} onClose={() => setAddOpen(false)} />}
      {editRow && <FormModal title="Edit Card" fields={FIELDS} initial={editRow}
        onSave={handleEdit} onClose={() => setEditRow(null)} />}
      {viewRow && (
        <Modal title="Card Details" onClose={() => setViewRow(null)}>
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
export default CardManagement;
