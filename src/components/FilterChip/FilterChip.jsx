export default function FilterChip({ id, label, checked, onChange }) {
  return (
    <div className="filter-chip">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor={id}>
        <span className="dot"></span>
        {label}
      </label>
    </div>
  );
}
