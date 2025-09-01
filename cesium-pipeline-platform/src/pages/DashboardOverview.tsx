import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Table, Tag, Space, Progress } from 'antd';
import { 
  BranchesOutlined, 
  AlertOutlined, 
  CheckCircleOutlined, 
  ExclamationCircleOutlined 
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import './DashboardOverview.css';

interface AlertItem {
  id: string;
  title: string;
  type: 'warning' | 'error' | 'info';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  isRead: boolean;
}

const DashboardOverview: React.FC = () => {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  useEffect(() => {
    // 模拟数据
    const mockAlerts: AlertItem[] = [
      {
        id: '1',
        title: '管网压力异常',
        type: 'warning',
        severity: 'medium',
        timestamp: '2024-01-15 10:30:00',
        isRead: false
      },
      {
        id: '2',
        title: '设备离线',
        type: 'error',
        severity: 'high',
        timestamp: '2024-01-15 09:15:00',
        isRead: true
      },
      {
        id: '3',
        title: '流量异常',
        type: 'warning',
        severity: 'low',
        timestamp: '2024-01-15 08:45:00',
        isRead: false
      }
    ];
    setAlerts(mockAlerts);
  }, []);

  // 管网分布图表配置
  const pipelineChartOption = {
    title: {
      text: '管网类型分布',
      textStyle: { color: '#fff', fontSize: 14 }
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: 10,
      top: 'center',
      textStyle: { color: '#fff' }
    },
    series: [
      {
        name: '管网类型',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '18',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 335, name: '供水管网' },
          { value: 310, name: '燃气管网' },
          { value: 234, name: '电力管网' },
          { value: 135, name: '通信管网' }
        ]
      }
    ]
  };

  // 预警趋势图表配置
  const alertTrendOption = {
    title: {
      text: '预警趋势',
      textStyle: { color: '#fff', fontSize: 14 }
    },
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLabel: { color: '#fff' }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#fff' }
    },
    series: [
      {
        name: '预警数量',
        type: 'line',
        data: [12, 19, 15, 25, 22, 18],
        smooth: true,
        lineStyle: { color: '#1890ff' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(24, 144, 255, 0.3)' },
              { offset: 1, color: 'rgba(24, 144, 255, 0.1)' }
            ]
          }
        }
      }
    ]
  };

  // 预警列表列配置
  const alertColumns = [
    {
      title: '预警标题',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: AlertItem) => (
        <Space>
          <span>{text}</span>
          {!record.isRead && <Tag color="red">新</Tag>}
        </Space>
      )
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const color = type === 'error' ? 'red' : type === 'warning' ? 'orange' : 'blue';
        return <Tag color={color}>{type.toUpperCase()}</Tag>;
      }
    },
    {
      title: '严重程度',
      dataIndex: 'severity',
      key: 'severity',
      render: (severity: string) => {
        const colorMap = {
          critical: 'red',
          high: 'orange',
          medium: 'yellow',
          low: 'green'
        };
        return <Tag color={colorMap[severity as keyof typeof colorMap]}>{severity.toUpperCase()}</Tag>;
      }
    },
    {
      title: '时间',
      dataIndex: 'timestamp',
      key: 'timestamp'
    }
  ];

  return (
    <div className="dashboard-overview">
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="stats-row">
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="总管网数"
              value={1128}
              prefix={<BranchesOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <Progress percent={85} size="small" showInfo={false} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="在线设备"
              value={892}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Progress percent={92} size="small" showInfo={false} strokeColor="#52c41a" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="预警数量"
              value={15}
              prefix={<AlertOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            <Progress percent={15} size="small" showInfo={false} strokeColor="#faad14" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="stat-card">
            <Statistic
              title="故障设备"
              value={8}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
            <Progress percent={8} size="small" showInfo={false} strokeColor="#ff4d4f" />
          </Card>
        </Col>
      </Row>

      {/* 图表区域 */}
      <Row gutter={[16, 16]} className="charts-row">
        <Col xs={24} lg={12}>
          <Card title="管网分布" className="chart-card">
            <ReactECharts option={pipelineChartOption} style={{ height: '300px' }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="预警趋势" className="chart-card">
            <ReactECharts option={alertTrendOption} style={{ height: '300px' }} />
          </Card>
        </Col>
      </Row>

      {/* 预警列表 */}
      <Row gutter={[16, 16]} className="alerts-row">
        <Col span={24}>
          <Card title="实时预警" className="alerts-card">
            <Table
              columns={alertColumns}
              dataSource={alerts}
              rowKey="id"
              pagination={false}
              size="small"
              className="alerts-table"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardOverview;
