import { useContext } from 'react';
import { MdPeople, MdWallet, MdCompareArrows, MdPayments, MdWarning } from 'react-icons/md';
import { FaDollarSign, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import DataTable from '../components/DataTable';
import ContextAPI from '../services/ContextAPI';

const Overview = () => {
  const { customers, accounts, transactions, loans } = useContext(ContextAPI);

  const totalBalance = accounts.reduce((s, a) => s + Number(a.balance), 0);
  const activeLoans  = loans.filter(l => l.status === 'approved').length;
  const alerts       = accounts.filter(a => Number(a.balance) < 1000).length;

  const cards = [
    { color:'bg-primary',       icon:<MdPeople size={38}/>,      label:'Total Customers',    val: customers.length,           stat:'5.2% from last month',  up:true  },
    { color:'bg-secondary',     icon:<MdWallet size={38}/>,      label:'Total Accounts',     val: accounts.length,            stat:'3.7% from last month',  up:false },
    { color:'bg-success',       icon:<FaDollarSign size={38}/>,  label:'Total Bank Balance', val:`$${totalBalance.toLocaleString()}`, stat:'8.1% from last month', up:true },
    { color:'bg-warning',       icon:<MdPayments size={38}/>,    label:'Active Loans',       val: activeLoans,                stat:'2.3% from last month',  up:false },
    { color:'bg-purple-800/80', icon:<MdCompareArrows size={38}/>, label:'Daily Transactions', val: transactions.length,      stat:'12.5% from yesterday',  up:true  },
    { color:'bg-danger',        icon:<MdWarning size={38}/>,     label:'Alerts',             val: alerts,                     stat:`${alerts} Low Balance Accounts`, up:false },
  ];

  const txnHeadings = ['Transaction ID','Account No','Type','Amount','Date','Status'];
  const txnKeys     = ['id','accountNo','type','amount','date','status'];

  return (
    <section className='mx-3 bg-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 rounded-xl shadow-xl py-7 px-5 mb-6'>
      {cards.map((c, i) => (
        <div key={i} className='px-5 py-6 bg-white shadow-md rounded-xl border-l-4 border-primary hover:shadow-xl hover:-translate-y-1 duration-300 cursor-pointer'>
          <div className='flex items-center gap-4'>
            <div className={`${c.color} text-white rounded-lg p-2`}>{c.icon}</div>
            <div>
              <p className='text-sm text-gray'>{c.label}</p>
              <p className='text-3xl font-bold text-dark'>{c.val}</p>
              <p className={`text-xs flex items-center gap-1 mt-1 ${c.up ? 'text-success' : 'text-danger'}`}>
                {c.label !== 'Alerts' && (c.up ? <FaArrowUp size={9}/> : <FaArrowDown size={9}/>)}
                {c.stat}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Recent Transactions */}
      <div className='col-span-1 md:col-span-2 p-5 shadow-md rounded-xl'>
        <h2 className='text-primary font-bold text-lg border-b border-border pb-3 mb-3'>Recent Transactions</h2>
        <DataTable data={transactions.slice(0,5)} headings={txnHeadings} keys={txnKeys} hint='overview' />
      </div>

      {/* Recent Customers */}
      <div className='col-span-1 p-5 shadow-md rounded-xl'>
        <h2 className='text-primary font-bold text-lg border-b border-border pb-3 mb-3'>Recent Customers</h2>
        <DataTable data={customers.slice(0,5)} headings={['Name','City','Status']} keys={['name','city','status']} hint='overview' />
      </div>
    </section>
  );
};
export default Overview;
