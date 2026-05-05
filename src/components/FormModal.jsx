import { useState } from 'react';
import Modal from './Modal';

/**
 * Generic form modal.
 * fields: [{ name, label, type:'text'|'select'|'number', options:[] }]
 * initial: { fieldName: value }
 * onSave(data)
 */
const FormModal = ({ title, fields, initial = {}, onSave, onClose }) => {
  const [form, setForm] = useState(initial);

  const handleChange = (name, value) => setForm(f => ({ ...f, [name]: value }));

  const handleSubmit = () => {
    // basic required check
    for (const f of fields) {
      if (!form[f.name] && form[f.name] !== 0) {
        alert(`${f.label} is required.`);
        return;
      }
    }
    onSave(form);
  };

  return (
    <Modal
      title={title}
      onClose={onClose}
      footer={
        <>
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-gray-light text-dark font-semibold hover:bg-border duration-200">Cancel</button>
          <button onClick={handleSubmit} className="px-4 py-2 rounded-md bg-primary text-white font-semibold hover:bg-primary-dark duration-200">Save</button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {fields.map(f => (
          <div key={f.name}>
            <label className="block text-sm font-semibold text-dark mb-1">{f.label}</label>
            {f.type === 'select' ? (
              <select
                value={form[f.name] ?? ''}
                onChange={e => handleChange(f.name, e.target.value)}
                className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
              >
                <option value="">Select...</option>
                {f.options.map((o, i) => <option key={i} value={o}>{o}</option>)}
              </select>
            ) : (
              <input
                type={f.type || 'text'}
                value={form[f.name] ?? ''}
                onChange={e => handleChange(f.name, f.type === 'number' ? Number(e.target.value) : e.target.value)}
                className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
                placeholder={f.placeholder || ''}
              />
            )}
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default FormModal;
