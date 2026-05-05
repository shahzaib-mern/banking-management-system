import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { MdLogout } from "react-icons/md";
import ContextAPI from "../services/ContextAPI";
import { panelMenu } from "../services/Panels";
import LogoutModal from "./LogoutModal";

const Panel = () => {
  const { show, setShow, activePanel, setActivePanel, unreadCount } = useContext(ContextAPI);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleClick = (item) => {
    setActivePanel(item.name);
    setShow(false);
  };

  // Live clock
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useState(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(t);
  });

  return (
    <>
      <aside className={`${!show && "hidden"} bg-white md:fixed md:bottom-0 md:top-16 md:overflow-y-auto lg:relative lg:top-auto pt-2 md:pt-3 z-30 w-full md:w-[18rem] shadow-lg lg:flex flex-col`}>
        <ul className="p-[15px] flex flex-col gap-1 flex-1">
          {panelMenu.map((item, i) => (
            <li
              key={i}
              className={`${activePanel === item.name ? "bg-primary text-white" : "text-dark hover:bg-gray-light"} rounded-lg cursor-pointer text-[0.93rem] font-semibold duration-200`}
            >
              <Link
                to={item.link}
                className="flex items-center gap-3 px-3 py-[10px]"
                onClick={() => handleClick(item)}
              >
                <item.icon size={22} />
                <span className="flex-1">{item.name}</span>
                {item.name === "Notifications" && unreadCount > 0 && (
                  <span className="bg-danger text-white text-[10px] px-2 py-[1px] rounded-full">{unreadCount}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setLogoutOpen(true)}
          className="flex items-center justify-center gap-2 p-4 font-semibold text-danger hover:bg-gray-light border-t border-border duration-200"
        >
          <MdLogout size={22} /> Logout
        </button>

        <div className="border-t border-border p-4 text-sm text-gray text-center">
          <p>System Status :: <strong className="text-success">Online</strong></p>
          <p className="mt-1">{time}</p>
        </div>
      </aside>

      <LogoutModal open={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </>
  );
};

export default Panel;
