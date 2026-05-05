import { Link } from 'react-router-dom';
const quickLinks = [
  { name:'Privacy Policy', url:'/policy' },
  { name:'Terms of Service', url:'/terms' },
  { name:'Contact Us', url:'/contact' },
];
const Footer = () => (
  <footer className='sticky bottom-0 z-30 bg-white border-t border-border px-6 py-3 flex flex-col lg:flex-row justify-between items-center gap-2 text-gray text-sm'>
    <p>© 2026 Prime Banking Management System. All rights reserved.</p>
    <ul className='flex gap-4'>
      {quickLinks.map((l,i) => (
        <Link key={i} to={l.url} className='hover:text-primary duration-300'>{l.name}</Link>
      ))}
    </ul>
  </footer>
);
export default Footer;
