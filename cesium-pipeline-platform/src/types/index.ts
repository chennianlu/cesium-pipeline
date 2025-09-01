// 基础类型定义
export interface Position {
  longitude: number;
  latitude: number;
  height?: number;
}

export interface ViewState {
  position: Position;
  heading: number;
  pitch: number;
  roll: number;
}

// 管网相关类型
export interface Pipeline {
  id: string;
  name: string;
  type: 'water' | 'gas' | 'electricity' | 'telecom';
  diameter: number;
  material: string;
  startPosition: Position;
  endPosition: Position;
  status: 'normal' | 'warning' | 'error';
  installationDate: string;
  lastMaintenance: string;
}

export interface PipelineNode {
  id: string;
  name: string;
  type: 'valve' | 'pump' | 'junction' | 'meter';
  position: Position;
  status: 'normal' | 'warning' | 'error';
}

// 监测设备类型
export interface MonitoringDevice {
  id: string;
  name: string;
  type: 'sensor' | 'camera' | 'flowmeter' | 'pressure';
  position: Position;
  status: 'online' | 'offline' | 'error';
  lastUpdate: string;
  data: Record<string, unknown>;
}

// 预警信息类型
export interface Alert {
  id: string;
  title: string;
  type: 'warning' | 'error' | 'info';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: string;
  position?: Position;
  deviceId?: string;
  pipelineId?: string;
  isRead: boolean;
}

// 图层类型
export interface Layer {
  id: string;
  name: string;
  type: 'pipeline' | 'device' | 'terrain' | 'imagery';
  visible: boolean;
  opacity: number;
  data?: unknown[];
}

// 统计数据类型
export interface StatisticsData {
  totalPipelines: number;
  totalDevices: number;
  activeAlerts: number;
  pipelineTypes: Record<string, number>;
  deviceTypes: Record<string, number>;
  alertTrends: Array<{ date: string; count: number }>;
}

// 用户类型
export interface User {
  id: string;
  name: string;
  role: 'admin' | 'operator' | 'viewer';
  permissions: string[];
}

// 应用状态类型
export interface AppState {
  user: User | null;
  currentView: ViewState;
  layers: Layer[];
  selectedPipeline: Pipeline | null;
  selectedDevice: MonitoringDevice | null;
  alerts: any[];
  loading: boolean;
  error: string | null;
}

// API 响应类型
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 分页类型
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}
