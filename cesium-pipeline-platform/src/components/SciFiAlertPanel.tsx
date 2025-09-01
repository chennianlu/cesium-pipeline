import React, { useState, useEffect } from 'react';
import './SciFiAlertPanel.css';

interface AlertMonitorPanelProps {
  alerts?: any[];
  onAlertClick?: (alert: any) => void;
  onMarkAsRead?: (alertId: string) => void;
  onClearAll?: () => void;
}

const SciFiAlertPanel: React.FC<AlertMonitorPanelProps> = ({
  alerts = [],
  onAlertClick,
  onMarkAsRead,
  onClearAll
}) => {
  const [activeTab, setActiveTab] = useState('all');
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const count = alerts.filter((alert: any) => !alert.isRead).length;
    setUnreadCount(count);
  }, [alerts]);

  const filteredAlerts = alerts.filter((alert: any) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !alert.isRead;
    return alert.type === activeTab;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#ff4d4f';
      case 'high': return '#ff7a45';
      case 'medium': return '#ffa940';
      case 'low': return '#52c41a';
      default: return '#1890ff';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'error': return '🔴';
      case 'warning': return '🟡';
      case 'info': return '🔵';
      default: return '⚪';
    }
  };

  const handleAlertClick = (alert: any) => {
    onAlertClick?.(alert);
    if (!alert.isRead) {
      onMarkAsRead?.(alert.id);
    }
  };

  const tabItems = [
    { key: 'all', label: `全部 (${alerts.length})` },
    { key: 'unread', label: `未读 (${unreadCount})` },
    { key: 'error', label: '错误' },
    { key: 'warning', label: '警告' },
    { key: 'info', label: '信息' },
  ];

  return (
    <div className="scifi-alert-panel">
      <div className="panel-header">
        <div className="header-title">
          <span className="title-icon">🚨</span>
          <span className="title-text">实时预警监控</span>
          {unreadCount > 0 && (
            <span className="unread-badge">{unreadCount}</span>
          )}
        </div>
        
        <button 
          className="clear-btn"
          onClick={onClearAll}
          disabled={alerts.length === 0}
        >
          清空
        </button>
      </div>

      <div className="tab-navigation">
        {tabItems.map((tab) => (
          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="alerts-container">
        {filteredAlerts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <div className="empty-text">暂无预警信息</div>
          </div>
        ) : (
          <div className="alerts-list">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`alert-item ${alert.isRead ? 'read' : 'unread'}`}
                onClick={() => handleAlertClick(alert)}
              >
                <div className="alert-header">
                  <div className="alert-type">
                    <span className="type-icon">{getTypeIcon(alert.type)}</span>
                    <span 
                      className="alert-title"
                      style={{ color: getSeverityColor(alert.severity) }}
                    >
                      {alert.title}
                    </span>
                  </div>
                  
                  <div 
                    className="severity-tag"
                    style={{ 
                      backgroundColor: getSeverityColor(alert.severity),
                      color: '#fff'
                    }}
                  >
                    {alert.severity.toUpperCase()}
                  </div>
                </div>

                <div className="alert-message">
                  {alert.message}
                </div>

                <div className="alert-footer">
                  <div className="alert-time">
                    <span className="time-icon">🕐</span>
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                  
                  {!alert.isRead && (
                    <div 
                      className="unread-indicator"
                      style={{ backgroundColor: getSeverityColor(alert.severity) }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {unreadCount > 0 && (
        <div className="unread-notification">
          <div className="notification-content">
            <span className="notification-icon">⚠️</span>
            <span className="notification-text">
              有 {unreadCount} 条未读预警
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SciFiAlertPanel;