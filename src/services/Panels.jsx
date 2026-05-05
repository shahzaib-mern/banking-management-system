import {
  MdDashboard, MdPeople, MdWallet, MdCompareArrows, MdPayments,
  MdCreditCard, MdBusiness, MdBadge, MdAssessment, MdNotifications,
  MdSettings, MdHelpOutline,
} from "react-icons/md";

export const panelMenu = [
  { name:"Dashboard",    link:"/",               icon: MdDashboard    },
  { name:"Customers",    link:"/customers",      icon: MdPeople       },
  { name:"Accounts",     link:"/accounts",       icon: MdWallet       },
  { name:"Transactions", link:"/transactions",   icon: MdCompareArrows},
  { name:"Loans",        link:"/loans",          icon: MdPayments     },
  { name:"Card Management", link:"/card-management", icon: MdCreditCard},
  { name:"Branches",     link:"/branches",       icon: MdBusiness     },
  { name:"Employees",    link:"/employees",      icon: MdBadge        },
  { name:"Reports",      link:"/reports",        icon: MdAssessment   },
  { name:"Notifications",link:"/notifications",  icon: MdNotifications},
  { name:"Settings",     link:"/settings",       icon: MdSettings     },
  { name:"Help / Support",link:"/help",          icon: MdHelpOutline  },
];
