function FilterBar({ providers, modelTypes, selectedProvider, selectedModelType, onProviderChange, onModelTypeChange }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">供应商:</label>
          <select
            value={selectedProvider}
            onChange={(e) => onProviderChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">全部</option>
            {providers.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">模型类型:</label>
          <select
            value={selectedModelType}
            onChange={(e) => onModelTypeChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">全部</option>
            {modelTypes.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {(selectedProvider || selectedModelType) && (
          <button
            onClick={() => {
              onProviderChange('')
              onModelTypeChange('')
            }}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            重置筛选
          </button>
        )}
      </div>
    </div>
  )
}

export default FilterBar
