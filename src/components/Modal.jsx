// Generic reusable modal shell
const Modal = ({ title, onClose, children, footer }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
      <div className="flex justify-between items-center px-6 py-4 border-b border-border">
        <h3 className="text-primary font-bold text-lg">{title}</h3>
        <button onClick={onClose} className="text-gray hover:text-dark text-xl leading-none">✕</button>
      </div>
      <div className="px-6 py-5 overflow-y-auto flex-1">{children}</div>
      {footer && <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">{footer}</div>}
    </div>
  </div>
);
export default Modal;
