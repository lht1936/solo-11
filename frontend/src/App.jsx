import { useState, useEffect } from 'react'
import StatsCard from './components/StatsCard'
import ProviderTable from './components/ProviderTable'
import FilterBar from './components/FilterBar'

function App() {
  const [providers, setProviders] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('outputPrice')
  const [sortOrder, setSortOrder] = useState('desc')
  const [filterProvider, setFilterProvider] = useState('')
  const [filterModelType, setFilterModelType] = useState('')

  useEffect(() => {
    fetchData()
    fetchStats()
  }, [])

  const fetchData = async () => {
    try {
      const params = new URLSearchParams()
      if (sortBy) params.append('sortBy', sortBy)
      if (sortOrder) params.append('order', sortOrder)
      if (filterProvider) params.append('provider', filterProvider)
      if (filterModelType) params.append('modelType', filterModelType)
      
      const response = await fetch(`/api/providers?${params}`)
      const result = await response.json()
      if (result.success) {
        setProviders(result.data)
      }
    } catch (error) {
      console.error('获取数据失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats')
      const result = await response.json()
      if (result.success) {
        setStats(result.data)
      }
    } catch (error) {
      console.error('获取统计信息失败:', error)
    }
  }

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('desc')
    }
  }

  useEffect(() => {
    fetchData()
  }, [sortBy, sortOrder, filterProvider, filterModelType])

  const uniqueProviders = [...new Set(providers.map(p => p.provider))]
  const uniqueModelTypes = [...new Set(providers.map(p => p.modelType))]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">国内大模型 API 价格对比</h1>
          <p className="text-blue-100">实时对比主流大模型供应商的接口价格，助您做出最优选择</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard 
              title="供应商数量" 
              value={stats.totalProviders} 
              suffix="家"
              icon="🏢"
            />
            <StatsCard 
              title="模型总数" 
              value={stats.totalModels} 
              suffix="个"
              icon="🤖"
            />
            <StatsCard 
              title="免费模型" 
              value={stats.freeModels} 
              suffix="个"
              icon="🎁"
            />
            <StatsCard 
              title="平均输出价格" 
              value={stats.avgOutputPrice} 
              suffix="元/百万Token"
              icon="💰"
              isPrice
            />
          </div>
        )}

        <FilterBar 
          providers={uniqueProviders}
          modelTypes={uniqueModelTypes}
          selectedProvider={filterProvider}
          selectedModelType={filterModelType}
          onProviderChange={setFilterProvider}
          onModelTypeChange={setFilterModelType}
        />

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">模型价格列表</h2>
              <span className="text-sm text-gray-500">
                按 {sortBy === 'outputPrice' ? '输出价格' : sortBy === 'inputPrice' ? '输入价格' : sortBy} {sortOrder === 'desc' ? '从高到低' : '从低到高'} 排序
              </span>
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-500">加载中...</div>
          ) : (
            <ProviderTable 
              providers={providers}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={handleSort}
            />
          )}
        </div>

        <div className="mt-8 p-6 bg-yellow-50 rounded-xl border border-yellow-200">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">📌 说明</h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• 价格数据来源于各厂商官方公开定价（2026年5月最新）</li>
            <li>• 计价单位：元/百万 Token，输入和输出分别计费</li>
            <li>• 实际使用价格可能因套餐、活动等因素有所不同</li>
            <li>• 建议访问官方网站获取最新、最准确的定价信息</li>
          </ul>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>国内大模型 API 价格对比工具 - 数据更新于 2026年5月</p>
        </div>
      </footer>
    </div>
  )
}

export default App
