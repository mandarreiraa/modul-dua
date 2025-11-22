export default function Button({ label, onClick }) {
  return (
    <button
      onClick={() => onClick(label)}
      className="p-4 bg-blue-200 text-xl rounded hover:bg-blue-300"
    >
      {label}
    </button>
  );
}