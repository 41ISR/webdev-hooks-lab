export default function Input({ value, onChange, placeholder, onKeyDown, id, className = "input" }) {
  return (
    <input
      id={id}
      className={className}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      type="text"
    />
  );
}
