import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const TABS = ['General','Security','Interest Rates','Backup & Restore'];

const Setting = () => {
  const [tab, setTab] = useState('General');
  const [general,  setGeneral]  = useLocalStorage('bms_settings_general',  { bankName:'PrimeBank', currency:'USD', dateFormat:'DD/MM/YYYY' });
  const [security, setSecurity] = useLocalStorage('bms_settings_security', { timeout:30, minLen:true, upper:true, nums:true, special:false, twoFA:false });
  const [rates,    setRates]    = useLocalStorage('bms_settings_rates',    { savings:2.5, current:1.0, fixed:5.0, personal:12.0, home:8.0 });

  const save = (msg) => alert(`${msg} saved successfully.`);

  return (
    <div className="mx-3 my-5 bg-white rounded-xl shadow-lg px-6 py-7">
      <h2 className="text-xl font-bold text-primary mb-6 pb-4 border-b border-border">System Settings</h2>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-semibold whitespace-nowrap border-b-2 duration-200 ${tab === t ? 'border-primary text-primary' : 'border-transparent text-gray hover:text-dark'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* General */}
      {tab === 'General' && (
        <div className="max-w-lg flex flex-col gap-4">
          <div><label className="text-sm font-semibold text-dark block mb-1">Bank Name</label>
            <input value={general.bankName} onChange={e => setGeneral(g => ({ ...g, bankName: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" /></div>
          <div><label className="text-sm font-semibold text-dark block mb-1">Default Currency</label>
            <select value={general.currency} onChange={e => setGeneral(g => ({ ...g, currency: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary">
              {['USD','EUR','GBP','PKR'].map(c => <option key={c}>{c}</option>)}
            </select></div>
          <div><label className="text-sm font-semibold text-dark block mb-1">Date Format</label>
            <select value={general.dateFormat} onChange={e => setGeneral(g => ({ ...g, dateFormat: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary">
              {['DD/MM/YYYY','MM/DD/YYYY','YYYY-MM-DD'].map(d => <option key={d}>{d}</option>)}
            </select></div>
          <button onClick={() => save('General Settings')}
            className="self-start px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">Save</button>
        </div>
      )}

      {/* Security */}
      {tab === 'Security' && (
        <div className="max-w-lg flex flex-col gap-5">
          <div><label className="text-sm font-semibold text-dark block mb-1">Session Timeout (minutes)</label>
            <input type="number" value={security.timeout} min={5} max={120}
              onChange={e => setSecurity(s => ({ ...s, timeout: Number(e.target.value) }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" /></div>
          <div>
            <label className="text-sm font-semibold text-dark block mb-2">Password Policy</label>
            {[['minLen','Minimum 8 characters'],['upper','Include uppercase'],['nums','Include numbers'],['special','Include special characters']].map(([k,l]) => (
              <label key={k} className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
                <input type="checkbox" checked={security[k]} onChange={e => setSecurity(s => ({ ...s, [k]: e.target.checked }))} /> {l}
              </label>
            ))}
          </div>
          <div>
            <label className="text-sm font-semibold text-dark block mb-2">Two-Factor Authentication</label>
            {['enabled','disabled'].map(v => (
              <label key={v} className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
                <input type="radio" name="twoFA" checked={security.twoFA === (v === 'enabled')}
                  onChange={() => setSecurity(s => ({ ...s, twoFA: v === 'enabled' }))} />
                {v.charAt(0).toUpperCase()+v.slice(1)}
              </label>
            ))}
          </div>
          <button onClick={() => save('Security Settings')}
            className="self-start px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">Save</button>
        </div>
      )}

      {/* Interest Rates */}
      {tab === 'Interest Rates' && (
        <div className="max-w-lg flex flex-col gap-4">
          {[['savings','Savings Account (%)'],['current','Current Account (%)'],['fixed','Fixed Deposit (%)'],['personal','Personal Loan (%)'],['home','Home Loan (%)']].map(([k,l]) => (
            <div key={k}><label className="text-sm font-semibold text-dark block mb-1">{l}</label>
              <input type="number" step="0.1" value={rates[k]}
                onChange={e => setRates(r => ({ ...r, [k]: Number(e.target.value) }))}
                className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" /></div>
          ))}
          <button onClick={() => save('Interest Rates')}
            className="self-start px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">Save</button>
        </div>
      )}

      {/* Backup */}
      {tab === 'Backup & Restore' && (
        <div className="flex flex-col gap-8 max-w-lg">
          <div>
            <h4 className="font-bold text-dark mb-2">Create Backup</h4>
            <p className="text-sm text-gray mb-3">Create a full backup of all banking system data.</p>
            <button onClick={() => alert('Backup created successfully!')}
              className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">🗄 Create Backup Now</button>
          </div>
          <div>
            <h4 className="font-bold text-dark mb-2">Restore from Backup</h4>
            <p className="text-sm text-gray mb-3">Restore system data from a previous backup file.</p>
            <input type="file" accept=".json,.bak,.sql"
              className="block w-full border border-border rounded-md px-3 py-2 text-sm mb-3" />
            <button onClick={() => alert('Restore initiated (demo only).')}
              className="px-5 py-2 bg-warning text-white text-sm font-semibold rounded-md hover:bg-yellow-600 duration-200">↺ Restore Backup</button>
          </div>
          <div>
            <h4 className="font-bold text-danger mb-2">Reset All Data</h4>
            <p className="text-sm text-gray mb-3">Clear all localStorage data and reset to seed data.</p>
            <button onClick={() => { if(window.confirm('Reset ALL data to defaults?')) { localStorage.clear(); window.location.reload(); } }}
              className="px-5 py-2 bg-danger text-white text-sm font-semibold rounded-md hover:bg-red-700 duration-200">⚠ Reset to Default</button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Setting;
