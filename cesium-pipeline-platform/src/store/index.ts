import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { 
  AppState, 
  User, 
  ViewState, 
  Layer, 
  Pipeline, 
  MonitoringDevice
} from '../types';

interface AppStore extends AppState {
  // 用户相关
  setUser: (user: User | null) => void;
  logout: () => void;
  
  // 视图相关
  setCurrentView: (view: ViewState) => void;
  
  // 图层相关
  setLayers: (layers: Layer[]) => void;
  toggleLayer: (layerId: string) => void;
  updateLayerOpacity: (layerId: string, opacity: number) => void;
  
  // 选择相关
  setSelectedPipeline: (pipeline: Pipeline | null) => void;
  setSelectedDevice: (device: MonitoringDevice | null) => void;
  
  // 预警相关
  setAlerts: (alerts: any[]) => void;
  addAlert: (alert: any) => void;
  markAlertAsRead: (alertId: string) => void;
  clearAlerts: () => void;
  
  // 加载状态
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const initialViewState: ViewState = {
  position: {
    longitude: 116.3974,
    latitude: 39.9093,
    height: 1000000
  },
  heading: 0,
  pitch: -90,
  roll: 0
};

const initialLayers: Layer[] = [
  {
    id: 'terrain',
    name: '地形图层',
    type: 'terrain',
    visible: true,
    opacity: 1.0
  },
  {
    id: 'imagery',
    name: '影像图层',
    type: 'imagery',
    visible: true,
    opacity: 1.0
  },
  {
    id: 'pipelines',
    name: '管网图层',
    type: 'pipeline',
    visible: true,
    opacity: 0.8
  },
  {
    id: 'devices',
    name: '设备图层',
    type: 'device',
    visible: true,
    opacity: 0.9
  }
];

export const useAppStore = create<AppStore>()(
  devtools(
    (set) => ({
      // 初始状态
      user: null,
      currentView: initialViewState,
      layers: initialLayers,
      selectedPipeline: null,
      selectedDevice: null,
      alerts: [],
      loading: false,
      error: null,

      // 用户相关操作
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),

      // 视图相关操作
      setCurrentView: (currentView) => set({ currentView }),

      // 图层相关操作
      setLayers: (layers) => set({ layers }),
      toggleLayer: (layerId) => set((state) => ({
        layers: state.layers.map(layer =>
          layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
        )
      })),
      updateLayerOpacity: (layerId, opacity) => set((state) => ({
        layers: state.layers.map(layer =>
          layer.id === layerId ? { ...layer, opacity } : layer
        )
      })),

      // 选择相关操作
      setSelectedPipeline: (selectedPipeline) => set({ selectedPipeline }),
      setSelectedDevice: (selectedDevice) => set({ selectedDevice }),

      // 预警相关操作
      setAlerts: (alerts) => set({ alerts }),
      addAlert: (alert) => set((state) => ({
        alerts: [alert, ...state.alerts]
      })),
      markAlertAsRead: (alertId) => set((state) => ({
    alerts: state.alerts.map((alert: any) =>
      alert.id === alertId ? { ...alert, isRead: true } : alert
    )
  })),
      clearAlerts: () => set({ alerts: [] }),

      // 加载状态操作
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error })
    }),
    {
      name: 'app-store'
    }
  )
);
