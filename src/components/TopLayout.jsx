import { useContext, useState } from 'react';
import { FaGreaterThan, FaPlus } from 'react-icons/fa';
import ContextAPI from '../services/ContextAPI';
import QuickActionModal from './QuickActionModal';

const getTitle = (panel) => {
  if (!panel) return '';
  if (panel === 'Dashboard') return 'Overview';
  if (['Card Management','Settings','Help / Support','Notifications','Reports'].includes(panel)) return panel;
  if (panel === 'Branches') return 'Branch Management';
  return panel.slice(0, -1) + ' Management';
};

const TopLayout = () => {
  const { activePanel } = useContext(ContextAPI);
  const [open, setOpen] = useState(false);
  const title = getTitle(activePanel);

  return (
    <>
      <div className='px-4 mt-5 mb-2 mx-1'>
        <div className='border-b border-border flex gap-2 justify-between items-center pb-4'>
          <div className='flex gap-2 items-center text-gray text-[15px]'>
            <span className='flex items-center gap-1'>Dashboard <FaGreaterThan size={10} /></span>
            <span className='text-primary font-semibold'>{title}</span>
          </div>
          <button
            onClick={() => setOpen(true)}
            className='px-3 h-10 bg-primary text-white rounded-md flex items-center gap-2 hover:bg-primary-dark text-sm font-medium'
          >
            <FaPlus size={11} /> Quick Action
          </button>
        </div>
      </div>
      <QuickActionModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};
export default TopLayout;
