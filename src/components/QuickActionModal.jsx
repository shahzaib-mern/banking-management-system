import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import ContextAPI from '../services/ContextAPI';
import { FaUserPlus, FaPlusCircle, FaExchangeAlt, FaHandHoldingUsd } from 'react-icons/fa';

const actions = [
  { label:'Add New Customer',  icon: FaUserPlus,        route:'/customers',     panel:'Customers'    },
  { label:'Open New Account',  icon: FaPlusCircle,      route:'/accounts',      panel:'Accounts'     },
  { label:'New Transaction',   icon: FaExchangeAlt,     route:'/transactions',  panel:'Transactions' },
  { label:'Process Loan',      icon: FaHandHoldingUsd,  route:'/loans',         panel:'Loans'        },
];

const QuickActionModal = ({ open, onClose }) => {
  const { setActivePanel } = useContext(ContextAPI);
  const navigate = useNavigate();
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-border">
          <h3 className="text-primary font-bold text-lg">Quick Actions</h3>
          <button onClick={onClose} className="text-gray hover:text-dark text-xl">✕</button>
        </div>
        <div className="grid grid-cols-2 gap-4 p-6">
          {actions.map((a, i) => (
            <button
              key={i}
              onClick={() => { setActivePanel(a.panel); navigate(a.route); onClose(); }}
              className="flex flex-col items-center gap-3 py-6 px-4 bg-gray-light rounded-xl hover:bg-primary hover:text-white group duration-200"
            >
              <a.icon size={30} className="text-primary group-hover:text-white duration-200" />
              <span className="text-sm font-semibold text-dark group-hover:text-white duration-200">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default QuickActionModal;
