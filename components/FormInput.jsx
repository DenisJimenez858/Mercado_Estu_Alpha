export default function FormInput({ label, type = "text", name, placeholder }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-bold mb-2 text-sm" htmlFor={name}>
        {label}
      </label>
      <input
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-shadow shadow-sm"
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        required
      />
    </div>
  );
}