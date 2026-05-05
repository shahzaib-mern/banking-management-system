import { useContext } from 'react';
import ContextAPI from '../services/ContextAPI';

const iconMap = { success:'✔', warning:'⚠', info:'ℹ' };
const colorMap = { success:'text-success', warning:'text-warning', info:'text-secondary' };

const Notifications = () => {
  const { notifications, markAllRead, clearAllNotifs, markOneRead } = useContext(ContextAPI);

  return (
    <div className="mx-3 my-5 bg-white rounded-xl shadow-lg px-6 py-7">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-border">
        <h2 className="text-xl font-bold text-primary">Notifications</h2>
        <div className="flex gap-3">
          <button onClick={markAllRead}
            className="px-3 py-2 text-sm font-semibold bg-gray-light text-dark rounded-md hover:bg-border duration-200">
            ✔ Mark All Read
          </button>
          <button onClick={() => window.confirm('Clear all notifications?') && clearAllNotifs()}
            className="px-3 py-2 text-sm font-semibold bg-danger text-white rounded-md hover:bg-red-700 duration-200">
            🗑 Clear All
          </button>
        </div>
      </div>

      {notifications.length === 0
        ? <p className="text-gray text-center py-12">No notifications.</p>
        : notifications.map(n => (
          <div key={n.id} onClick={() => markOneRead(n.id)}
            className={`flex gap-4 p-4 border-b border-gray-light cursor-pointer hover:bg-gray-light/40 rounded-lg mb-1 ${!n.read ? 'bg-primary/5' : ''}`}>
            <span className={`text-xl mt-1 ${colorMap[n.type] || 'text-secondary'}`}>{iconMap[n.type] || 'ℹ'}</span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-dark text-sm">{n.title}</p>
                {!n.read && <span className="text-xs bg-primary text-white px-2 py-[1px] rounded-full">New</span>}
              </div>
              <p className="text-xs text-gray mt-1">{n.message}</p>
              <p className="text-[10px] text-gray mt-1">{n.time} · {n.date}</p>
            </div>
          </div>
        ))
      }
    </div>
  );
};
export default Notifications;
