import { useState } from "react";
import { FaEye, FaEdit, FaBan, FaCheck } from "react-icons/fa";
import StatusBadge from "./StatusBadge";

/**
 * Props:
 *  data      – array of row objects
 *  headings  – display column labels (array of strings)
 *  keys      – matching object keys (same order as headings, omit "actions")
 *  hint      – 'overview' hides action column
 *  onView / onEdit / onToggle – callbacks(row)
 *  tableName – used for row height
 */
const DataTable = ({ data, headings = [], keys = [], hint, onView, onEdit, onToggle }) => {
  const [search, setSearch] = useState("");

  if (!data || data.length === 0)
    return <div className="p-6 text-gray text-sm">No data available.</div>;

  const filtered = search
    ? data.filter(row =>
        keys.some(k => String(row[k] ?? "").toLowerCase().includes(search.toLowerCase()))
      )
    : data;

  const rowH   = hint === 'overview' ? 'h-14' : 'h-16';
  const headerBg = hint === 'overview' ? 'bg-white text-gray border-b-2 border-border' : 'bg-gray-light text-dark border-b-2 border-border';

  return (
    <div className="overflow-x-auto">
      {hint !== 'overview' && (
        <input
          type="text"
          placeholder="Search in table..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="mb-3 px-3 py-2 border border-border rounded-md text-sm w-full max-w-xs focus:outline-none focus:border-primary"
        />
      )}
      <table className="table-auto w-full text-sm">
        <thead>
          <tr className={headerBg}>
            {headings.map((h, i) => (
              <th key={i} className={`text-left font-semibold px-3 py-3 whitespace-nowrap ${h === 'Actions' ? 'text-center' : ''}`}>{h}</th>
            ))}
            {hint !== 'overview' && <th className="text-center font-semibold px-3 py-3">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filtered.map((row, ri) => (
            <tr key={ri} className={`${rowH} border-b border-border hover:bg-gray-light/30 cursor-pointer transition`}>
              {keys.map((k, ki) => (
                <td key={ki} className="px-3 py-2 text-dark text-xs md:text-sm">
                  {k === 'status'
                    ? <StatusBadge status={row[k]} />
                    : k === 'amount' || k === 'balance'
                    ? `$${Number(row[k]).toLocaleString()}`
                    : row[k]}
                </td>
              ))}
              {hint !== 'overview' && (
                <td className="px-3 py-2">
                  <div className="flex justify-center gap-2">
                    {onView && (
                      <button onClick={() => onView(row)} className="w-8 h-7 flex items-center justify-center rounded bg-primary text-white hover:bg-primary-dark" title="View">
                        <FaEye size={13} />
                      </button>
                    )}
                    {onEdit && (
                      <button onClick={() => onEdit(row)} className="w-8 h-7 flex items-center justify-center rounded bg-warning text-white hover:bg-yellow-600" title="Edit">
                        <FaEdit size={13} />
                      </button>
                    )}
                    {onToggle && (
                      <button
                        onClick={() => onToggle(row)}
                        className={`w-8 h-7 flex items-center justify-center rounded text-white ${
                          row.status?.toLowerCase() === 'active' || row.status?.toLowerCase() === 'approved'
                            ? 'bg-danger hover:bg-red-700'
                            : 'bg-success hover:bg-green-700'
                        }`}
                        title={row.status?.toLowerCase() === 'active' ? 'Deactivate' : 'Activate'}
                      >
                        {row.status?.toLowerCase() === 'active' || row.status?.toLowerCase() === 'approved'
                          ? <FaBan size={13} />
                          : <FaCheck size={13} />
                        }
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {filtered.length === 0 && <p className="text-center text-gray py-6 text-sm">No results found.</p>}
    </div>
  );
};

export default DataTable;
