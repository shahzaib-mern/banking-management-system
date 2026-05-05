# Prime Bank - Banking Management Dashboard
Prime Bank is a modern, responsive **React-based banking dashboard** designed for managing core banking operations. Built with the latest frontend technologies, it provides an intuitive interface for viewing and interacting with accounts, customers, transactions, loans, reports, and more.

This is a **demo application** using mock data and local storage for persistence – perfect for prototyping or learning banking UI patterns.

## ✨ Features

- **Dashboard Overview**: Key metrics, quick actions, and recent activity summaries.
- **Customer Management**: View customer details, accounts, and history.
- **Account & Transaction Management**: List, filter, and view account statements and transactions.
- **Employee & Branch Management**: Staff directory and branch information.
- **Loans & Cards**: Loan applications, card management.
- **Reports & Notifications**: Generate reports, manage alerts.
- **Settings & Help**: User preferences and documentation.
- **Responsive Design**: Mobile-first UI with Tailwind CSS.
- **Data Persistence**: LocalStorage for state (via custom hooks).
- **Interactive Components**: Modals, data tables, panels, status badges.

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| Framework | React 18, Vite |
| Styling | Tailwind CSS 3 |
| State | React Context, Custom Hooks (useLocalStorage) |
| UI Components | Custom (DataTable, Modals, Panels, etc.) |
| Data | Mock API (seedData.js), LocalStorage |
| Build Tools | Vite, PostCSS, ESLint |
| Other | React Router (pages), vite-plugin-react |

## 🚀 Quick Start

1. **Clone/Navigate** to the project:
   ```
   cd c:/Users/Shazaib/Desktop/Softelio/BankingSystem/prime_bank
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run development server**:
   ```
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production**:
   ```
   npm run build
   ```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production (dist/) |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## 📁 Project Structure

```
prime_bank/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI (DataTable, Modals, Header, Footer, etc.)
│   ├── data/            # Mock data (seedData.js)
│   ├── hooks/           # Custom hooks (useLocalStorage.js)
│   ├── pages/           # Page components (Accounts.jsx, Customers.jsx, etc.)
│   ├── services/        # API mocks, Context, Panels
│   ├── assets/          # Images/icons
│   ├── App.jsx          # Root app
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── tailwind.config.js   # Tailwind config
├── vite.config.js       # Vite config
├── package.json         # Dependencies
└── README.md            # This file
```

## 🖥️ Screenshots

*(Add screenshots of dashboard, tables, modals here for better visuals)*

## 🔧 Development

- **Adding Data**: Extend `src/data/seedData.js` and update services.
- **New Pages**: Add to `src/pages/`, import in App.jsx/router.
- **Customization**: Edit Tailwind config for themes, components for UI.
- **Real Backend**: Replace mock APIData.jsx with real API calls (Axios/Fetch).
- **Testing**: Add Vitest/Jest for components.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details (create if needed).

## 🤝 Contributing

Fork, PR with `blackboxai/` branch prefix. Follow ESLint rules.

---

**Built with ❤️ for banking UIs. Enjoy managing your mock bank!**
