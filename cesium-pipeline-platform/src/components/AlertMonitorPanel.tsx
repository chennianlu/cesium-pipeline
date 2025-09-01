import React, { useState, useEffect } from 'react';
import { Card, List, Tag, Button, Space, Typography, Badge, Alert as AntAlert } from 'antd';
import { 
  WarningOutlined, 
  BellOutlined, 
  CloseCircleOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';


const { Text } = Typography;

interface AlertMonitorPanelProps {
  alerts?: any[];
  onAlertClick?: (alert: any) => void;
  onMarkAsRead?: (alertId: string) => void;
  onClearAll?: () => void;
}

const AlertMonitorPanel: React.FC<AlertMonitorPanelProps> = ({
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
      default: return '#d9d9d9';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'error': return <CloseCircleOutlined />;
      case 'warning': return <WarningOutlined />;
      case 'info': return <BellOutlined />;
      default: return <BellOutlined />;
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
    <Card 
      title={
        <Space>
          <WarningOutlined />
          <span>实时预警监控</span>
          {unreadCount > 0 && (
            <Badge count={unreadCount} style={{ backgroundColor: '#ff4d4f' }} />
          )}
        </Space>
      }
      style={{ width: 350, background: 'rgba(255, 255, 255, 0.95)' }}
      styles={{
        body: { padding: 0 }
      }}
      extra={
        <Button 
          size="small" 
          onClick={onClearAll}
          disabled={alerts.length === 0}
        >
          清空
        </Button>
      }
      tabList={tabItems}
      activeTabKey={activeTab}
      onTabChange={setActiveTab}
    >
      <div style={{ maxHeight: 400, overflowY: 'auto' }}>
        {filteredAlerts.length === 0 ? (
          <div style={{ padding: 24, textAlign: 'center' }}>
            <Text type="secondary">暂无预警信息</Text>
          </div>
        ) : (
          <List
            dataSource={filteredAlerts}
            renderItem={(alert) => (
              <List.Item
                style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid #f0f0f0',
                  cursor: 'pointer',
                  backgroundColor: alert.isRead ? '#ffffff' : '#f9f0ff',
                  transition: 'background-color 0.3s'
                }}
                onClick={() => handleAlertClick(alert)}
              >
                <div style={{ width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <Space>
                      {getTypeIcon(alert.type)}
                      <Text 
                        strong 
                        style={{ 
                          color: alert.isRead ? '#000000' : getSeverityColor(alert.severity),
                          fontSize: '14px'
                        }}
                      >
                        {alert.title}
                      </Text>
                    </Space>
                    <Tag 
                      color={getSeverityColor(alert.severity)}
                      style={{ margin: 0, fontSize: '10px', padding: '2px 6px' }}
                    >
                      {alert.severity.toUpperCase()}
                    </Tag>
                  </div>
                  
                  <Text 
                    type="secondary" 
                    style={{ 
                      fontSize: '12px', 
                      display: 'block', 
                      marginBottom: 8,
                      lineHeight: 1.4
                    }}
                    ellipsis={true}
                  >
                    {alert.message}
                  </Text>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space size="small">
                      <ClockCircleOutlined style={{ fontSize: '12px' }} />
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </Text>
                    </Space>
                    
                    {!alert.isRead && (
                      <Badge 
                        dot 
                        style={{ 
                          backgroundColor: getSeverityColor(alert.severity) 
                        }} 
                      />
                    )}
                  </div>
                </div>
              </List.Item>
            )}
          />
        )}
      </div>
      
      {unreadCount > 0 && (
        <div style={{ padding: '12px 16px', borderTop: '1px solid #f0f0f0' }}>
          <AntAlert
            message={`有 ${unreadCount} 条未读预警`}
            type="warning"
            showIcon
            closable
          />
        </div>
      )}
    </Card>
  );
};

export default AlertMonitorPanel;