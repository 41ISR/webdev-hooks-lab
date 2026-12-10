import './FilterChip.css';

export default function FilterChip({ active, onClick }) {
  return (
    <div className="filter-chip">
      <input type="checkbox" id="filterCheckbox" checked={active} onChange={onClick} />
      <label htmlFor="filterCheckbox">
        <span className="dot" />
        Только непрочитанные
      </label>
    </div>
  );
}