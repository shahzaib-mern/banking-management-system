import { useState } from "react";
import ContextAPI from "./ContextAPI";
import useLocalStorage from "../hooks/useLocalStorage";
import {
  seedCustomers, seedAccounts, seedTransactions,
  seedLoans, seedCards, seedBranches, seedEmployees, seedNotifications
} from "../data/seedData";

const APIData = ({ children }) => {
  // UI state
  const [show, setShow] = useState(false);
  const [activePanel, setActivePanel] = useState("Dashboard");
  const [modal, setModal] = useState(null); // { type, data } or null

  // Persistent data via localStorage
  const [customers,     setCustomers]     = useLocalStorage("bms_customers",     seedCustomers);
  const [accounts,      setAccounts]      = useLocalStorage("bms_accounts",      seedAccounts);
  const [transactions,  setTransactions]  = useLocalStorage("bms_transactions",  seedTransactions);
  const [loans,         setLoans]         = useLocalStorage("bms_loans",         seedLoans);
  const [cards,         setCards]         = useLocalStorage("bms_cards",         seedCards);
  const [branches,      setBranches]      = useLocalStorage("bms_branches",      seedBranches);
  const [employees,     setEmployees]     = useLocalStorage("bms_employees",     seedEmployees);
  const [notifications, setNotifications] = useLocalStorage("bms_notifications", seedNotifications);

  // ── Notification helpers ────────────────────────────────────────────────────
  const markAllRead    = () => setNotifications(n => n.map(x => ({ ...x, read: true })));
  const clearAllNotifs = () => setNotifications([]);
  const markOneRead    = (id) => setNotifications(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  const unreadCount    = notifications.filter(n => !n.read).length;

  const value = {
    // UI
    show, setShow,
    activePanel, setActivePanel,
    modal, setModal,
    // Data + setters
    customers, setCustomers,
    accounts,  setAccounts,
    transactions, setTransactions,
    loans,     setLoans,
    cards,     setCards,
    branches,  setBranches,
    employees, setEmployees,
    notifications, setNotifications,
    // Helpers
    markAllRead, clearAllNotifs, markOneRead, unreadCount,
  };

  return (
    <ContextAPI.Provider value={value}>
      {children}
    </ContextAPI.Provider>
  );
};

export default APIData;
