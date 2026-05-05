const LogoutModal = ({ open, onClose }) => {
  if (!open) return null;
  const handleLogout = () => {
    alert("You have been logged out successfully.");
    onClose();
  };
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl w-[90%] max-w-md shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-border">
          <h3 className="text-primary font-bold text-lg">Confirm Logout</h3>
          <button onClick={onClose} className="text-gray hover:text-dark text-xl">✕</button>
        </div>
        <div className="px-6 py-5 text-dark">Are you sure you want to logout from the Banking Management System?</div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-gray-light text-dark font-semibold hover:bg-border duration-200">Cancel</button>
          <button onClick={handleLogout} className="px-4 py-2 rounded-md bg-primary text-white font-semibold hover:bg-primary-dark duration-200">Logout</button>
        </div>
      </div>
    </div>
  );
};
export default LogoutModal;
