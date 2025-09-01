import type { Pipeline } from '../types';

// 上海市管线数据 - 模拟数据
export const shanghaiPipelines: Pipeline[] = [
  // 供水管网 (蓝色)
  {
    id: 'water-1',
    name: '供水主干管-1',
    type: 'water',
    diameter: 800,
    material: '钢管',
    startPosition: { longitude: 121.4700, latitude: 31.2350, height: 0 },
    endPosition: { longitude: 121.4800, latitude: 31.2350, height: 0 },
    status: 'normal',
    installationDate: '2020-01-15',
    lastMaintenance: '2023-06-20'
  },
  {
    id: 'water-2',
    name: '供水主干管-2',
    type: 'water',
    diameter: 600,
    material: '铸铁管',
    startPosition: { longitude: 121.4750, latitude: 31.2300, height: 0 },
    endPosition: { longitude: 121.4750, latitude: 31.2400, height: 0 },
    status: 'normal',
    installationDate: '2018-05-10',
    lastMaintenance: '2023-08-15'
  },
  {
    id: 'water-3',
    name: '供水支管-1',
    type: 'water',
    diameter: 300,
    material: 'PE管',
    startPosition: { longitude: 121.4720, latitude: 31.2320, height: 0 },
    endPosition: { longitude: 121.4720, latitude: 31.2280, height: 0 },
    status: 'normal',
    installationDate: '2021-03-20',
    lastMaintenance: '2023-10-05'
  },

  // 燃气管网 (黄色)
  {
    id: 'gas-1',
    name: '燃气主干管-1',
    type: 'gas',
    diameter: 500,
    material: '钢管',
    startPosition: { longitude: 121.4650, latitude: 31.2320, height: 0 },
    endPosition: { longitude: 121.4750, latitude: 31.2320, height: 0 },
    status: 'normal',
    installationDate: '2019-08-12',
    lastMaintenance: '2023-07-30'
  },
  {
    id: 'gas-2',
    name: '燃气主干管-2',
    type: 'gas',
    diameter: 400,
    material: '钢管',
    startPosition: { longitude: 121.4680, latitude: 31.2280, height: 0 },
    endPosition: { longitude: 121.4680, latitude: 31.2380, height: 0 },
    status: 'normal',
    installationDate: '2020-11-05',
    lastMaintenance: '2023-09-18'
  },
  {
    id: 'gas-3',
    name: '燃气支管-1',
    type: 'gas',
    diameter: 200,
    material: 'PE管',
    startPosition: { longitude: 121.4660, latitude: 31.2300, height: 0 },
    endPosition: { longitude: 121.4700, latitude: 31.2300, height: 0 },
    status: 'normal',
    installationDate: '2022-02-14',
    lastMaintenance: '2023-11-22'
  },

  // 电力管网 (红色)
  {
    id: 'electricity-1',
    name: '电力电缆-1',
    type: 'electricity',
    diameter: 150,
    material: '电缆',
    startPosition: { longitude: 121.4800, latitude: 31.2320, height: 0 },
    endPosition: { longitude: 121.4850, latitude: 31.2320, height: 0 },
    status: 'normal',
    installationDate: '2017-04-25',
    lastMaintenance: '2023-05-10'
  },
  {
    id: 'electricity-2',
    name: '电力电缆-2',
    type: 'electricity',
    diameter: 120,
    material: '电缆',
    startPosition: { longitude: 121.4820, latitude: 31.2280, height: 0 },
    endPosition: { longitude: 121.4820, latitude: 31.2350, height: 0 },
    status: 'normal',
    installationDate: '2018-09-18',
    lastMaintenance: '2023-08-28'
  },
  {
    id: 'electricity-3',
    name: '电力分支-1',
    type: 'electricity',
    diameter: 80,
    material: '电缆',
    startPosition: { longitude: 121.4830, latitude: 31.2300, height: 0 },
    endPosition: { longitude: 121.4870, latitude: 31.2300, height: 0 },
    status: 'normal',
    installationDate: '2021-12-08',
    lastMaintenance: '2023-10-15'
  },

  // 通信管网 (绿色)
  {
    id: 'telecom-1',
    name: '通信光缆-1',
    type: 'telecom',
    diameter: 100,
    material: '光缆',
    startPosition: { longitude: 121.4750, latitude: 31.2250, height: 0 },
    endPosition: { longitude: 121.4850, latitude: 31.2250, height: 0 },
    status: 'normal',
    installationDate: '2020-06-30',
    lastMaintenance: '2023-07-12'
  },
  {
    id: 'telecom-2',
    name: '通信光缆-2',
    type: 'telecom',
    diameter: 80,
    material: '光缆',
    startPosition: { longitude: 121.4780, latitude: 31.2220, height: 0 },
    endPosition: { longitude: 121.4780, latitude: 31.2280, height: 0 },
    status: 'normal',
    installationDate: '2021-03-15',
    lastMaintenance: '2023-09-05'
  },
  {
    id: 'telecom-3',
    name: '通信分支-1',
    type: 'telecom',
    diameter: 60,
    material: '电缆',
    startPosition: { longitude: 121.4800, latitude: 31.2230, height: 0 },
    endPosition: { longitude: 121.4830, latitude: 31.2230, height: 0 },
    status: 'normal',
    installationDate: '2022-08-20',
    lastMaintenance: '2023-11-30'
  }
];

// 获取管线统计信息
export const getPipelineStatistics = () => {
  const stats = {
    water: shanghaiPipelines.filter(p => p.type === 'water').length,
    gas: shanghaiPipelines.filter(p => p.type === 'gas').length,
    electricity: shanghaiPipelines.filter(p => p.type === 'electricity').length,
    telecom: shanghaiPipelines.filter(p => p.type === 'telecom').length,
    total: shanghaiPipelines.length
  };
  
  return stats;
};