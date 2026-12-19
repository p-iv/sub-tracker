export default function SearchBar() {
  return (
    <div className="flex items-center justify-center">
      <input
        type="text"
        placeholder="Search subscription..."
        className="w-full max-w-md px-4 py-2 bg-slate-800 text-slate-50 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 "
      />
    </div>
  );
}
