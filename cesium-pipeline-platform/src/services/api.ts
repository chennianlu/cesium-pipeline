import axios from 'axios';
import type { 
  Pipeline, 
  MonitoringDevice, 
  User, 
  Layer,
  ApiResponse,
  Pagination 
} from '../types';

// 创建 axios 实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      // 未授权，清除 token 并跳转到登录页
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 管网相关 API
export const pipelineApi = {
  // 获取管网列表
  getPipelines: (params?: Record<string, unknown>): Promise<ApiResponse<{ data: Pipeline[]; pagination: Pagination }>> =>
    api.get('/pipelines', { params }),

  // 获取管网详情
  getPipeline: (id: string): Promise<ApiResponse<Pipeline>> =>
    api.get(`/pipelines/${id}`),

  // 创建管网
  createPipeline: (data: Partial<Pipeline>): Promise<ApiResponse<Pipeline>> =>
    api.post('/pipelines', data),

  // 更新管网
  updatePipeline: (id: string, data: Partial<Pipeline>): Promise<ApiResponse<Pipeline>> =>
    api.put(`/pipelines/${id}`, data),

  // 删除管网
  deletePipeline: (id: string): Promise<ApiResponse<void>> =>
    api.delete(`/pipelines/${id}`),

  // 获取管网统计
  getStatistics: (): Promise<ApiResponse<Record<string, unknown>>> =>
    api.get('/pipelines/statistics'),
};

// 设备相关 API
export const deviceApi = {
  // 获取设备列表
  getDevices: (params?: Record<string, unknown>): Promise<ApiResponse<{ data: MonitoringDevice[]; pagination: Pagination }>> =>
    api.get('/devices', { params }),

  // 获取设备详情
  getDevice: (id: string): Promise<ApiResponse<MonitoringDevice>> =>
    api.get(`/devices/${id}`),

  // 获取设备数据
  getDeviceData: (id: string, params?: Record<string, unknown>): Promise<ApiResponse<Record<string, unknown>>> =>
    api.get(`/devices/${id}/data`, { params }),

  // 创建设备
  createDevice: (data: Partial<MonitoringDevice>): Promise<ApiResponse<MonitoringDevice>> =>
    api.post('/devices', data),

  // 更新设备
  updateDevice: (id: string, data: Partial<MonitoringDevice>): Promise<ApiResponse<MonitoringDevice>> =>
    api.put(`/devices/${id}`, data),

  // 删除设备
  deleteDevice: (id: string): Promise<ApiResponse<void>> =>
    api.delete(`/devices/${id}`),
};

// 预警相关 API
export const alertApi = {
  // 获取预警列表
  getAlerts: (params?: Record<string, unknown>): Promise<ApiResponse<{ data: any[]; pagination: Pagination }>> =>
    api.get('/alerts', { params }),

  // 获取预警详情
  getAlert: (id: string): Promise<ApiResponse<any>> =>
    api.get(`/alerts/${id}`),

  // 标记预警为已读
  markAsRead: (id: string): Promise<ApiResponse<void>> =>
    api.put(`/alerts/${id}/read`),

  // 批量标记为已读
  markMultipleAsRead: (ids: string[]): Promise<ApiResponse<void>> =>
    api.put('/alerts/read', { ids }),

  // 获取预警统计
  getStatistics: (): Promise<ApiResponse<Record<string, unknown>>> =>
    api.get('/alerts/statistics'),
};

// 用户相关 API
export const userApi = {
  // 登录
  login: (credentials: { username: string; password: string }): Promise<ApiResponse<{ user: User; token: string }>> =>
    api.post('/auth/login', credentials),

  // 登出
  logout: (): Promise<ApiResponse<void>> =>
    api.post('/auth/logout'),

  // 获取当前用户信息
  getCurrentUser: (): Promise<ApiResponse<User>> =>
    api.get('/auth/me'),

  // 更新用户信息
  updateProfile: (data: Partial<User>): Promise<ApiResponse<User>> =>
    api.put('/auth/profile', data),
};

// 地图相关 API
export const mapApi = {
  // 获取图层配置
  getLayers: (): Promise<ApiResponse<Layer[]>> =>
    api.get('/map/layers'),

  // 更新图层配置
  updateLayers: (layers: Layer[]): Promise<ApiResponse<Layer[]>> =>
    api.put('/map/layers', { layers }),

  // 获取地图配置
  getConfig: (): Promise<ApiResponse<Record<string, unknown>>> =>
    api.get('/map/config'),

  // 获取地形数据
  getTerrain: (bounds: Record<string, unknown>): Promise<ApiResponse<Record<string, unknown>>> =>
    api.get('/map/terrain', { params: bounds }),

  // 获取影像数据
  getImagery: (bounds: Record<string, unknown>): Promise<ApiResponse<Record<string, unknown>>> =>
    api.get('/map/imagery', { params: bounds }),
};

export default api;
