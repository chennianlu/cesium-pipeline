import React, { useState } from 'react';
import { Layout, Button, Space, Typography } from 'antd';
import { 
  DashboardOutlined, 
  BranchesOutlined, 
  FullscreenOutlined, 
  FullscreenExitOutlined,
  UserOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import './DashboardLayout.css';

const { Header, Content } = Layout;
const { Title } = Typography;

interface DashboardLayoutProps {
  children: React.ReactNode;
  onMenuChange?: (page: 'overview' | 'pipeline') => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, onMenuChange }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(dayjs());
  const [currentPage, setCurrentPage] = useState<'overview' | 'pipeline'>('overview');

  // 更新时间
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 处理全屏切换
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // 处理页面切换
  const handlePageChange = (page: 'overview' | 'pipeline') => {
    setCurrentPage(page);
    if (onMenuChange) {
      onMenuChange(page);
    }
  };

  return (
    <Layout className="dashboard-layout">
      {/* Cesium 3D 背景 */}
      <div className="cesium-background">
        <div id="cesium-container" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* 顶部标题栏 */}
      <Header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <img src="/logo.png" alt="Logo" />
            <Title level={3} className="title">智慧管网管理平台</Title>
          </div>
        </div>
        
        <div className="header-center">
          <Space size="large">
            <Button
              type={currentPage === 'overview' ? 'primary' : 'default'}
              icon={<DashboardOutlined />}
              onClick={() => handlePageChange('overview')}
              size="large"
              className="page-switch-btn"
            >
              智慧管网总览
            </Button>
            <Button
              type={currentPage === 'pipeline' ? 'primary' : 'default'}
              icon={<BranchesOutlined />}
              onClick={() => handlePageChange('pipeline')}
              size="large"
              className="page-switch-btn"
            >
              管网设施一张图
            </Button>
          </Space>
        </div>
        
        <div className="header-right">
          <Space size="large">
            <div className="time-display">
              <ClockCircleOutlined />
              <span>{currentTime.format('YYYY-MM-DD HH:mm:ss')}</span>
            </div>
            
            <div className="user-info">
              <UserOutlined />
              <span>管理员</span>
            </div>
            
            <Button
              type="text"
              icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              onClick={toggleFullscreen}
              className="fullscreen-btn"
            />
          </Space>
        </div>
      </Header>

      {/* 左侧监控面板 */}
      <div className="left-panel">
        <div className="panel-content">
          <div className="panel-title">实时监控</div>
          <div className="panel-body">
            {/* 左侧面板内容 */}
            {children}
          </div>
        </div>
      </div>

      {/* 右侧监控面板 */}
      <div className="right-panel">
        <div className="panel-content">
          <div className="panel-title">数据分析</div>
          <div className="panel-body">
            {/* 右侧面板内容 */}
            {children}
          </div>
        </div>
      </div>

      {/* 主内容区域 */}
      <Content className="dashboard-content">
        {/* 主内容区域，通常用于显示 Cesium 地图或其他内容 */}
      </Content>
    </Layout>
  );
};

export default DashboardLayout;
