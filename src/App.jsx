import { useContext, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Header      from "./components/Header";
import Panel       from "./components/Panel";
import Footer      from "./components/Footer";
import TopLayout   from "./components/TopLayout";
import ContextAPI  from "./services/ContextAPI";

import Overview       from "./pages/Overview";
import Customers      from "./pages/Customers";
import Accounts       from "./pages/Accounts";
import Transactions   from "./pages/Transactions";
import Loans          from "./pages/Loans";
import CardManagement from "./pages/CardManagement";
import Branches       from "./pages/Branches";
import Employees      from "./pages/Employees";
import Reports        from "./pages/Reports";
import Notifications  from "./pages/Notifications";
import Setting        from "./pages/Setting";
import Help           from "./pages/Help";

function App() {
  const { show } = useContext(ContextAPI);

  useEffect(() => {
    AOS.init({ duration: 250, easing: "ease-out-cubic", once: false });
  }, []);

  useEffect(() => { AOS.refreshHard(); }, [show]);

  return (
    <BrowserRouter>
      <Header />
      <div className="flex mt-14 md:mt-16 min-h-screen">
        <Panel />
        <main className={`${show ? "hidden md:block" : ""} w-full bg-[#f8f9fa]`}>
          <TopLayout />
          <Routes>
            <Route path="/"                element={<Overview />}       />
            <Route path="/customers"       element={<Customers />}      />
            <Route path="/accounts"        element={<Accounts />}       />
            <Route path="/transactions"    element={<Transactions />}   />
            <Route path="/loans"           element={<Loans />}          />
            <Route path="/card-management" element={<CardManagement />} />
            <Route path="/branches"        element={<Branches />}       />
            <Route path="/employees"       element={<Employees />}      />
            <Route path="/reports"         element={<Reports />}        />
            <Route path="/notifications"   element={<Notifications />}  />
            <Route path="/settings"        element={<Setting />}        />
            <Route path="/help"            element={<Help />}           />
          </Routes>
        </main>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
