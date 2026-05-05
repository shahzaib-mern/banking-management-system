// ── Seed / initial data for all entities ──────────────────────────────────────

export const seedCustomers = [
  { id:"CUST-001", name:"Ali Khan",     cnic:"35202-1234567-1", phone:"0301-1234567", email:"ali.k@email.com",    city:"Lahore",    status:"active"   },
  { id:"CUST-002", name:"Sara Ahmed",   cnic:"61101-1234567-2", phone:"0312-1234567", email:"sara.a@email.com",   city:"Karachi",   status:"inactive" },
  { id:"CUST-003", name:"Usman Raza",   cnic:"42101-1234567-3", phone:"0321-1234567", email:"usman.r@email.com",  city:"Islamabad", status:"active"   },
  { id:"CUST-004", name:"Ayesha Noor",  cnic:"37405-1234567-4", phone:"0333-1234567", email:"ayesha.n@email.com", city:"Multan",    status:"active"   },
  { id:"CUST-005", name:"Bilal Hussain",cnic:"54400-1234567-5", phone:"0345-1234567", email:"bilal.h@email.com",  city:"Faisalabad",status:"inactive" },
];

export const seedAccounts = [
  { accountNo:"ACC-789456", customer:"Ali Khan",     type:"Savings",       balance:15500, status:"active",   openDate:"2024-01-12" },
  { accountNo:"ACC-123789", customer:"Ali Khan",     type:"Current",       balance:25000, status:"active",   openDate:"2023-11-05" },
  { accountNo:"ACC-456123", customer:"Sara Ahmed",   type:"Savings",       balance:8500,  status:"active",   openDate:"2024-01-05" },
  { accountNo:"ACC-987321", customer:"Ahmed Raza",   type:"Fixed Deposit", balance:50000, status:"inactive", openDate:"2023-09-15" },
  { accountNo:"ACC-654987", customer:"Ayesha Noor",  type:"Current",       balance:12300, status:"active",   openDate:"2024-02-20" },
];

export const seedTransactions = [
  { id:"TXN-10045", accountNo:"ACC-789456", type:"Deposit",    amount:1000, date:"2024-01-15", status:"success"  },
  { id:"TXN-10046", accountNo:"ACC-123789", type:"Withdrawal", amount:500,  date:"2024-01-14", status:"success"  },
  { id:"TXN-10047", accountNo:"ACC-456123", type:"Transfer",   amount:2000, date:"2024-01-14", status:"pending"  },
  { id:"TXN-10048", accountNo:"ACC-987321", type:"Deposit",    amount:5000, date:"2024-01-13", status:"failed"   },
  { id:"TXN-10049", accountNo:"ACC-654987", type:"Withdrawal", amount:750,  date:"2024-01-13", status:"pending"  },
];

export const seedLoans = [
  { id:"LN-001", customer:"Ali Khan",   type:"Home Loan",     amount:50000, interest:8,  duration:"10 Years", status:"approved", appliedDate:"2024-01-10" },
  { id:"LN-002", customer:"Sara Ahmed", type:"Personal Loan", amount:10000, interest:12, duration:"3 Years",  status:"pending",  appliedDate:"2024-01-14" },
  { id:"LN-003", customer:"Usman Raza", type:"Car Loan",      amount:20000, interest:10, duration:"5 Years",  status:"pending",  appliedDate:"2024-01-16" },
];

export const seedCards = [
  { cardNo:"**** **** **** 3456", type:"Debit",  account:"ACC-789456", expiry:"12/27", status:"active"  },
  { cardNo:"**** **** **** 7891", type:"Credit", account:"ACC-123789", expiry:"08/26", status:"active"  },
  { cardNo:"**** **** **** 2234", type:"Debit",  account:"ACC-456123", expiry:"03/25", status:"blocked" },
];

export const seedBranches = [
  { id:"BR-01", name:"Main Branch",    city:"Lahore",    manager:"Ahmed Ali",   address:"123 Main Street, Lahore",   phone:"042-1234567" },
  { id:"BR-02", name:"Karachi Branch", city:"Karachi",   manager:"Fatima Khan", address:"456 Sea View, Karachi",     phone:"021-9876543" },
  { id:"BR-03", name:"Islamabad Branch",city:"Islamabad",manager:"Tariq Mehmood",address:"789 Blue Area, Islamabad",phone:"051-3456789" },
];

export const seedEmployees = [
  { id:"EMP-101", name:"Sara Ahmed",   role:"Teller",   branch:"Main Branch",     status:"active", joinDate:"2023-05-15" },
  { id:"EMP-102", name:"Bilal Khan",   role:"Manager",  branch:"Karachi Branch",  status:"active", joinDate:"2022-10-10" },
  { id:"EMP-103", name:"Zara Malik",   role:"Cashier",  branch:"Islamabad Branch",status:"active", joinDate:"2023-08-01" },
  { id:"EMP-104", name:"Hamid Sheikh", role:"Analyst",  branch:"Main Branch",     status:"inactive",joinDate:"2021-03-20"},
];

export const seedNotifications = [
  { id:1, title:"Loan Application Approved", message:"Loan LN-001 for Ali Khan has been approved.",       time:"10:30 AM", date:"2024-01-15", type:"success", read:false },
  { id:2, title:"Low Balance Alert",         message:"Account ACC-789456 has a low balance of $150.",     time:"09:15 AM", date:"2024-01-15", type:"warning", read:false },
  { id:3, title:"New Customer Registered",   message:"Ahmed Raza has been registered as a new customer.", time:"Yesterday", date:"2024-01-14", type:"info",   read:false },
];
