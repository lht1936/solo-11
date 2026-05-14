const express = require('express');
const cors = require('cors');
const llmProviders = require('./data/llmProviders');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/providers', (req, res) => {
  const { sortBy, order, provider, modelType } = req.query;
  
  let data = [...llmProviders];
  
  if (provider) {
    data = data.filter(item => item.provider.includes(provider));
  }
  
  if (modelType) {
    data = data.filter(item => item.modelType === modelType);
  }
  
  if (sortBy) {
    data.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (typeof aVal === 'number') {
        return order === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      if (order === 'asc') {
        return aVal.localeCompare(bVal, 'zh-CN');
      }
      return bVal.localeCompare(aVal, 'zh-CN');
    });
  }
  
  res.json({
    success: true,
    data: data,
    total: data.length,
    lastUpdated: new Date().toISOString()
  });
});

app.get('/api/providers/:id', (req, res) => {
  const provider = llmProviders.find(p => p.id === parseInt(req.params.id));
  
  if (!provider) {
    return res.status(404).json({
      success: false,
      message: '未找到该模型提供商'
    });
  }
  
  res.json({
    success: true,
    data: provider
  });
});

app.get('/api/stats', (req, res) => {
  const totalProviders = new Set(llmProviders.map(p => p.provider)).size;
  const totalModels = llmProviders.length;
  const avgInputPrice = llmProviders.reduce((sum, p) => sum + p.inputPrice, 0) / totalModels;
  const avgOutputPrice = llmProviders.reduce((sum, p) => sum + p.outputPrice, 0) / totalModels;
  
  const freeModels = llmProviders.filter(p => p.inputPrice === 0 && p.outputPrice === 0).length;
  
  const providerStats = {};
  llmProviders.forEach(p => {
    if (!providerStats[p.provider]) {
      providerStats[p.provider] = [];
    }
    providerStats[p.provider].push(p.model);
  });
  
  res.json({
    success: true,
    data: {
      totalProviders,
      totalModels,
      avgInputPrice: parseFloat(avgInputPrice.toFixed(2)),
      avgOutputPrice: parseFloat(avgOutputPrice.toFixed(2)),
      freeModels,
      providerStats
    }
  });
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`API 端点:`);
  console.log(`  GET /api/providers - 获取所有大模型列表`);
  console.log(`  GET /api/providers/:id - 获取单个大模型详情`);
  console.log(`  GET /api/stats - 获取统计信息`);
});
