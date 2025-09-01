import React, { useState, useEffect, useRef } from 'react';
import CesiumMap from '../components/CesiumMap';
import PipelineAnalysisPanel from '../components/PipelineAnalysisPanel';
import SciFiAlertPanel from '../components/SciFiAlertPanel';
import { useAppStore } from '../store';
import type { Pipeline } from '../types';
import * as Cesium from 'cesium';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'overview' | 'pipeline'>('overview');
  const [alerts, setAlerts] = useState<any[]>([]);
  const [pipelines, setPipelines] = useState<Pipeline[]>([]);
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const { setLoading } = useAppStore();

  useEffect(() => {
    // 加载初始数据
    const loadInitialData = async () => {
      setLoading(true);
      try {
        // 模拟加载管网数据
        const mockPipelines: Pipeline[] = [
          {
            id: 'pipeline-001',
            name: '主供水管道',
            type: 'water',
            diameter: 500,
            material: '钢管',
            startPosition: { longitude: 116.3974, latitude: 39.9093, height: 0 },
            endPosition: { longitude: 116.4074, latitude: 39.9193, height: 0 },
            status: 'normal',
            installationDate: '2020-01-15',
            lastMaintenance: '2023-06-20'
          },
          {
            id: 'pipeline-002',
            name: '燃气管线A',
            type: 'gas',
            diameter: 300,
            material: 'PE管',
            startPosition: { longitude: 116.3874, latitude: 39.8993, height: 0 },
            endPosition: { longitude: 116.3974, latitude: 39.9093, height: 0 },
            status: 'warning',
            installationDate: '2018-05-10',
            lastMaintenance: '2022-12-15'
          }
        ];

        // 模拟预警数据
        const mockAlerts: any[] = [
          {
            id: 'alert-001',
            title: '压力异常',
            type: 'warning',
            severity: 'high',
            message: '主供水管道压力超过阈值，请立即检查',
            timestamp: new Date().toISOString(),
            position: { longitude: 116.3974, latitude: 39.9093, height: 0 },
            deviceId: 'sensor-001',
            pipelineId: 'pipeline-001',
            isRead: false
          },
          {
            id: 'alert-002',
            title: '流量过低',
            type: 'warning',
            severity: 'medium',
            message: '燃气管线A流量低于正常范围',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            position: { longitude: 116.3874, latitude: 39.8993, height: 0 },
            deviceId: 'sensor-002',
            pipelineId: 'pipeline-002',
            isRead: false
          }
        ];

        setPipelines(mockPipelines);
        setAlerts(mockAlerts);
        console.log('加载初始数据完成');
      } catch (error) {
        console.error('加载初始数据失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [setLoading]);

  const handleViewerReady = (viewer: Cesium.Viewer) => {
    viewerRef.current = viewer;
  };

  const handleAlertClick = (alert: any) => {
    console.log('预警点击:', alert);
    if (viewerRef.current && alert.position) {
      viewerRef.current.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(
          alert.position.longitude,
          alert.position.latitude,
          1000
        ),
        duration: 1.5
      });
    }
  };

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(prev => prev.map((alert: any) =>
    alert.id === alertId ? { ...alert, isRead: true } : alert
  ));
  };

  const handleClearAlerts = () => {
    setAlerts([]);
  };

  const handleAnalysisTypeChange = (type: string) => {
    console.log('分析类型变更:', type);
    // 这里可以触发相应的分析功能
  };

  const handleProfileAnalysis = (pipelineId: string) => {
    console.log('剖面分析:', pipelineId);
    // 这里可以触发剖面分析功能
  };

  const handleExcavationSimulation = (position: { longitude: number; latitude: number }, radius: number) => {
    console.log('开挖模拟:', position, radius);
    // 这里可以触发开挖模拟功能
  };

  const handleVisibilityToggle = (layer: string, visible: boolean) => {
    console.log('图层可见性:', layer, visible);
    // 这里可以控制图层显示
  };

  const renderLeftPanelContent = () => {
    switch (currentPage) {
      case 'overview':
        return (
          <SciFiAlertPanel
           alerts={alerts}
           onAlertClick={handleAlertClick}
           onMarkAsRead={handleMarkAsRead}
           onClearAll={handleClearAlerts}
         />
        );
      case 'pipeline':
        return (
          <PipelineAnalysisPanel
            onAnalysisTypeChange={handleAnalysisTypeChange}
            onProfileAnalysis={handleProfileAnalysis}
            onExcavationSimulation={handleExcavationSimulation}
            onVisibilityToggle={handleVisibilityToggle}
          />
        );
      default:
        return null;
    }
  };

  const renderRightPanelContent = () => {
    return (
      <div className="right-panel-content">
        <h3>管网监测统计</h3>
        
        <div className="monitoring-stats">
          <div className="stat-item">
            <span className="stat-label">总管道长度</span>
            <span className="stat-value">1,245.8 km</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">在线监测点</span>
            <span className="stat-value success">128</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">预警设备</span>
            <span className="stat-value warning">12</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">故障设备</span>
            <span className="stat-value error">3</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">今日流量</span>
            <span className="stat-value">2,458 m³</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">压力监测</span>
            <span className="stat-value">0.85 MPa</span>
          </div>
        </div>
        
        <div className="pipeline-analysis">
          <h4 style={{ margin: '24px 0 16px 0', color: '#e6f7ff', fontSize: '18px' }}>
            管材类型分布
          </h4>
          
          <div className="analysis-item">
            <span className="analysis-label">钢管</span>
            <span className="analysis-value">45.2%</span>
          </div>
          
          <div className="analysis-item">
            <span className="analysis-label">PE管</span>
            <span className="analysis-value">32.8%</span>
          </div>
          
          <div className="analysis-item">
            <span className="analysis-label">铸铁管</span>
            <span className="analysis-value">12.5%</span>
          </div>
          
          <div className="analysis-item">
            <span className="analysis-label">其他</span>
            <span className="analysis-value">9.5%</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      {/* Cesium 地图作为背景 */}
      <div className="cesium-map-container">
        <CesiumMap
          onViewerReady={handleViewerReady}
          pipelines={currentPage === 'pipeline' ? pipelines : []}
          alerts={alerts}
          showAnalysis={currentPage === 'pipeline'}
          show3DTiles={true}
        />
      </div>
      
      {/* 顶部标题栏 */}
      <div className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <img src="/logo.png" alt="Logo" />
            <h3 className="title">智慧管网管理平台</h3>
          </div>
        </div>
        
        <div className="header-center">
          <div className="page-switch-buttons">
            <button
              className={`page-switch-btn ${currentPage === 'overview' ? 'active' : ''}`}
              onClick={() => setCurrentPage('overview')}
            >
              <span className="btn-icon">📊</span>
              智慧管网总览
            </button>
            <button
              className={`page-switch-btn ${currentPage === 'pipeline' ? 'active' : ''}`}
              onClick={() => setCurrentPage('pipeline')}
            >
              <span className="btn-icon">🏗️</span>
              管网设施一张图
            </button>
          </div>
        </div>
        
        <div className="header-right">
          <div className="time-display">
            <span className="time-icon">🕐</span>
            <span>{new Date().toLocaleString()}</span>
          </div>
          
          <div className="user-info">
            <span className="user-icon">👤</span>
            <span>管理员</span>
          </div>
        </div>
      </div>

      {/* 左侧监控面板 */}
      <div className="left-panel">
        {renderLeftPanelContent()}
      </div>

      {/* 右侧监控面板 */}
      <div className="right-panel">
        {renderRightPanelContent()}
      </div>
    </div>
  );
};

export default Dashboard;
