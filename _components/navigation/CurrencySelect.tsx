export default function CurrencySelect() {
  return (
    <div className="flex items-center h-full">
      <div className=" h-full inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-800 px-3 py-1.5 text-xs text-slate-400">
        <span>Currency:</span>
        <select className=" h-full bg-transparent font-medium text-slate-200 focus:outline-none">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
          <option value="CAD">CAD</option>
        </select>
      </div>
    </div>
  );
}
