import { useContext, useState } from "react";
import { MdAccountBalance, MdMenu } from "react-icons/md";
import { FaUserAlt, FaBell } from "react-icons/fa";
import ContextAPI from "../services/ContextAPI";

function Header() {
  const { show, setShow, notifications, markOneRead, unreadCount } = useContext(ContextAPI);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 w-full px-3 py-2 md:px-6 md:py-3 shadow-lg flex justify-between items-center z-40 bg-white">
        {/* Logo */}
        <div className="flex gap-3 items-center">
          <MdAccountBalance size={34} className="text-primary" />
          <h1 className="text-xl md:text-2xl font-bold font-poppins text-primary">PrimeBank BMS</h1>
        </div>

        {/* Hamburger (md screens) */}
        <div className="text-primary cursor-pointer lg:hidden md:absolute md:left-64" onClick={() => setShow(!show)}>
          <MdMenu size={28} />
        </div>

        {/* User + Bell */}
        <div className="hidden md:flex gap-3 items-center">
          <div className="rounded-full h-10 w-10 bg-primary flex justify-center items-center text-white">
            <FaUserAlt size={18} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-sm">Admin User</span>
            <span className="text-gray text-xs">Administrator</span>
          </div>
          {/* Bell */}
          <div className="relative cursor-pointer" onClick={() => setNotifOpen(!notifOpen)}>
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-1 bg-danger text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
            <FaBell size={19} className="text-gray hover:text-primary duration-300" />
          </div>
        </div>
      </header>

      {/* Notifications Slide Panel */}
      <div className={`fixed top-14 md:top-16 right-0 h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)] w-72 bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ${notifOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex justify-between items-center px-5 py-4 border-b border-border">
          <h3 className="text-primary font-bold text-lg">Notifications</h3>
          <button onClick={() => setNotifOpen(false)} className="text-gray hover:text-dark text-xl">✕</button>
        </div>
        <div className="overflow-y-auto flex-1">
          {notifications.length === 0
            ? <p className="text-center text-gray mt-10 text-sm">No notifications</p>
            : notifications.map(n => (
              <div
                key={n.id}
                onClick={() => markOneRead(n.id)}
                className={`flex gap-3 p-4 border-b border-gray-light cursor-pointer hover:bg-gray-light/40 ${!n.read ? "bg-primary/5" : ""}`}
              >
                <span className={`mt-1 text-lg ${n.type === "success" ? "text-success" : n.type === "warning" ? "text-warning" : "text-secondary"}`}>
                  {n.type === "success" ? "✔" : n.type === "warning" ? "⚠" : "ℹ"}
                </span>
                <div>
                  <p className="font-semibold text-sm text-dark">{n.title}</p>
                  <p className="text-xs text-gray mt-[2px]">{n.message}</p>
                  <p className="text-[10px] text-gray mt-1">{n.time} · {n.date}</p>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      {/* Overlay to close notif panel */}
      {notifOpen && <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />}
    </>
  );
}

export default Header;
