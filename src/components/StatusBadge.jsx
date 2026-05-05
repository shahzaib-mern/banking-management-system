// Reusable colored status pill
const StatusBadge = ({ status }) => {
  const s = status?.toLowerCase();
  const style =
    s === 'active' || s === 'success' || s === 'approved'
      ? 'bg-green-100 text-success'
      : s === 'pending'
      ? 'bg-yellow-100 text-warning'
      : 'bg-red-100 text-danger';
  return (
    <span className={`inline-flex items-center justify-center px-2 py-[2px] rounded-full text-xs font-semibold ${style}`}>
      {status?.charAt(0).toUpperCase() + status?.slice(1)}
    </span>
  );
};
export default StatusBadge;
