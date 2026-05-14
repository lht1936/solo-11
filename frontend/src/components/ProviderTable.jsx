function ProviderTable({ providers, sortBy, sortOrder, onSort }) {
  const getSortIcon = (column) => {
    if (sortBy !== column) return '↕️'
    return sortOrder === 'asc' ? '↑' : '↓'
  }

  const getPriceColor = (price) => {
    if (price === 0) return 'text-green-600 font-bold'
    if (price < 2) return 'text-green-500'
    if (price < 10) return 'text-yellow-600'
    return 'text-red-600 font-bold'
  }

  const getModelTypeBadge = (type) => {
    const colors = {
      '旗舰': 'bg-purple-100 text-purple-700',
      '轻量': 'bg-blue-100 text-blue-700',
      '极速': 'bg-green-100 text-green-700',
      '推理': 'bg-orange-100 text-orange-700',
      '开源旗舰': 'bg-teal-100 text-teal-700',
      '开源进阶': 'bg-cyan-100 text-cyan-700',
      '开源轻量': 'bg-lime-100 text-lime-700'
    }
    return colors[type] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              供应商 / 模型
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              类型
            </th>
            <th 
              className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              onClick={() => onSort('inputPrice')}
            >
              输入价格 {getSortIcon('inputPrice')}
            </th>
            <th 
              className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
              onClick={() => onSort('outputPrice')}
            >
              输出价格 {getSortIcon('outputPrice')}
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              上下文窗口
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              免费额度
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              API 地址
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {providers.map((provider) => (
            <tr key={provider.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-4">
                <div className="font-semibold text-gray-900">{provider.provider}</div>
                <div className="text-sm text-gray-500">{provider.model}</div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {provider.features.map((feature, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getModelTypeBadge(provider.modelType)}`}>
                  {provider.modelType}
                </span>
              </td>
              <td className="px-4 py-4">
                <span className={getPriceColor(provider.inputPrice)}>
                  {provider.inputPrice === 0 ? '免费' : `¥${provider.inputPrice}`}
                </span>
                <div className="text-xs text-gray-400">元/百万Token</div>
              </td>
              <td className="px-4 py-4">
                <span className={getPriceColor(provider.outputPrice)}>
                  {provider.outputPrice === 0 ? '免费' : `¥${provider.outputPrice}`}
                </span>
                <div className="text-xs text-gray-400">元/百万Token</div>
              </td>
              <td className="px-4 py-4 text-sm text-gray-700">
                {provider.contextWindow}
              </td>
              <td className="px-4 py-4 text-sm text-gray-600 max-w-xs truncate">
                {provider.freeQuota}
              </td>
              <td className="px-4 py-4">
                <div className="text-xs text-gray-500 font-mono truncate max-w-xs" title={provider.apiEndpoint}>
                  {provider.apiEndpoint}
                </div>
                <a 
                  href={provider.officialUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                >
                  官网 →
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProviderTable
