import { FaSearch } from 'react-icons/fa';

/**
 * Wrapper used by all management pages.
 * Props: title, onAdd, addLabel, addIcon, searchValue, onSearch, children
 */
const PageLayout = ({ title, onAdd, addLabel = 'Add New', addIcon, searchValue, onSearch, children }) => (
  <div className="px-4 my-5 mx-2 rounded-xl bg-white shadow-lg">
    <div className="pt-7 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <h2 className="text-xl font-bold text-primary">{title}</h2>
      <div className="relative w-full md:w-64">
        <input
          type="text"
          value={searchValue}
          onChange={e => onSearch && onSearch(e.target.value)}
          placeholder={`Search ${title.split(' ')[0]}...`}
          className="w-full py-2 pl-8 pr-3 border border-border rounded-md text-sm focus:outline-none focus:border-primary"
        />
        <FaSearch className="absolute top-[10px] left-2 text-gray" size={13} />
      </div>
    </div>

    {onAdd && (
      <button
        onClick={onAdd}
        className="mb-5 flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-md hover:bg-primary-dark duration-200"
      >
        {addIcon && <span>{addIcon}</span>}
        {addLabel}
      </button>
    )}

    <div className="pb-8">{children}</div>
  </div>
);

export default PageLayout;
