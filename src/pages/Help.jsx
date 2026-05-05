import { useState } from 'react';
import { FaPhone, FaEnvelope, FaComments, FaDownload } from 'react-icons/fa';

const faqs = [
  { q:'How do I add a new customer?', a:'Go to the Customers panel and click "Add New Customer". Fill in the required details and save.' },
  { q:'How can I process a transaction?', a:'Navigate to Transactions and click "New Transaction". Select type, account, and amount.' },
  { q:'How do I approve a loan application?', a:'Go to the Loans panel, find a Pending loan, and use the toggle action to Approve or Reject.' },
  { q:'How can I generate reports?', a:'Navigate to the Reports panel, select report type and date range, then click Generate.' },
  { q:'How to block a card?', a:'Go to Card Management, find the card and click the toggle button to Block or Activate it.' },
];

const Help = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [msg, setMsg]  = useState({ name:'', email:'', subject:'', message:'' });

  const handleSend = () => {
    if (!msg.name || !msg.email || !msg.message) return alert('Please fill all required fields.');
    alert(`Message sent from ${msg.name}. We will respond within 24 hours.`);
    setMsg({ name:'', email:'', subject:'', message:'' });
  };

  return (
    <div className="mx-3 my-5 flex flex-col gap-6">
      {/* FAQ */}
      <div className="bg-white rounded-xl shadow-lg px-6 py-7">
        <h2 className="text-xl font-bold text-primary mb-5 pb-4 border-b border-border">Frequently Asked Questions</h2>
        {faqs.map((f, i) => (
          <div key={i} className="border-b border-gray-light">
            <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="w-full text-left py-3 font-semibold text-dark flex justify-between items-center text-sm hover:text-primary duration-200">
              {f.q}
              <span className="text-lg text-gray">{openFaq === i ? '−' : '+'}</span>
            </button>
            {openFaq === i && <p className="text-sm text-gray pb-3 pr-4">{f.a}</p>}
          </div>
        ))}
      </div>

      {/* Contact Methods */}
      <div className="bg-white rounded-xl shadow-lg px-6 py-7">
        <h2 className="text-xl font-bold text-primary mb-5 pb-4 border-b border-border">Contact Support</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {[
            { icon:<FaPhone size={28}/>,    title:'Phone Support',  info:'+92-300-123456',          sub:'Available 24/7'          },
            { icon:<FaEnvelope size={28}/>, title:'Email Support',  info:'support@primebank.com',   sub:'Response within 24 hours'},
            { icon:<FaComments size={28}/>, title:'Live Chat',      info:'Chat with our team',      sub:'Mon–Fri 9am–6pm', btn:true },
          ].map((c, i) => (
            <div key={i} className="flex flex-col items-center text-center p-5 bg-gray-light rounded-xl">
              <div className="text-primary mb-3">{c.icon}</div>
              <h4 className="font-bold text-dark mb-1">{c.title}</h4>
              <p className="text-sm text-dark font-semibold">{c.info}</p>
              <p className="text-xs text-gray mt-1">{c.sub}</p>
              {c.btn && <button onClick={() => alert('Live chat coming soon!')}
                className="mt-3 px-4 py-2 bg-primary text-white text-xs font-semibold rounded-md hover:bg-primary-dark duration-200">Start Chat</button>}
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <h3 className="font-bold text-dark text-lg mb-4">Send us a Message</h3>
        <div className="max-w-lg flex flex-col gap-4">
          {[['name','Your Name','text'],['email','Your Email','email'],['subject','Subject','text']].map(([k,l,t]) => (
            <div key={k}><label className="text-sm font-semibold text-dark block mb-1">{l}</label>
              <input type={t} value={msg[k]} onChange={e => setMsg(m => ({ ...m, [k]: e.target.value }))}
                className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" /></div>
          ))}
          <div><label className="text-sm font-semibold text-dark block mb-1">Message</label>
            <textarea rows={4} value={msg.message} onChange={e => setMsg(m => ({ ...m, message: e.target.value }))}
              className="w-full border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary" /></div>
          <button onClick={handleSend}
            className="self-start px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">Send Message</button>
        </div>
      </div>

      {/* System Guide */}
      <div className="bg-white rounded-xl shadow-lg px-6 py-7">
        <h2 className="text-xl font-bold text-primary mb-4 pb-4 border-b border-border">System Guide</h2>
        <p className="text-sm text-gray mb-4">Refer to these resources for detailed documentation:</p>
        <ul className="flex flex-col gap-3 mb-5">
          {['User Manual (PDF)','Administrator Guide','Security Best Practices','Troubleshooting Guide'].map(l => (
            <li key={l}><a href="#" onClick={e => e.preventDefault()} className="text-primary text-sm hover:underline">📄 {l}</a></li>
          ))}
        </ul>
        <button onClick={() => alert('Documentation download coming soon!')}
          className="flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200">
          <FaDownload size={13}/> Download Complete Documentation
        </button>
      </div>
    </div>
  );
};
export default Help;
