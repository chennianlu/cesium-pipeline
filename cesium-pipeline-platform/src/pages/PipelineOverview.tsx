import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Input, Button, Space, Tag, Drawer, Form, Select } from 'antd';
import { FilterOutlined, EyeOutlined } from '@ant-design/icons';
import CesiumMap from '../components/CesiumMap';
import { shanghaiPipelines } from '../data/shanghaiPipelines';
import './PipelineOverview.css';

const { Search } = Input;

interface PipelineItem {
  id: string;
  name: string;
  type: 'water' | 'gas' | 'electricity' | 'telecom';
  diameter: number;
  material: string;
  status: 'normal' | 'warning' | 'error';
  length: number;
  installationDate: string;
}

const PipelineOverview: React.FC = () => {
  const [pipelines, setPipelines] = useState<PipelineItem[]>([]);
  const [selectedPipeline, setSelectedPipeline] = useState<PipelineItem | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    // 使用上海市管线数据
    const pipelinesWithLength: PipelineItem[] = shanghaiPipelines.map(pipeline => ({
      ...pipeline,
      length: calculatePipelineLength(pipeline) // 计算管线长度
    }));
    setPipelines(pipelinesWithLength);
  }, []);

  // 计算管线长度（简化计算，实际应该使用地理距离计算）
  const calculatePipelineLength = (pipeline: any): number => {
    const start = pipeline.startPosition;
    const end = pipeline.endPosition;
    // 简化的距离计算（实际应该使用Haversine公式）
    const latDiff = Math.abs(start.latitude - end.latitude);
    const lonDiff = Math.abs(start.longitude - end.longitude);
    return Math.round(Math.sqrt(latDiff * latDiff + lonDiff * lonDiff) * 111000); // 近似转换为米
  };

  const getTypeColor = (type: string) => {
    const colorMap = {
      water: 'blue',
      gas: 'orange',
      electricity: 'green',
      telecom: 'purple'
    };
    return colorMap[type as keyof typeof colorMap] || 'default';
  };

  const getStatusColor = (status: string) => {
    const colorMap = {
      normal: 'green',
      warning: 'orange',
      error: 'red'
    };
    return colorMap[status as keyof typeof colorMap] || 'default';
  };

  const columns = [
    {
      title: '管网名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span style={{ color: '#fff' }}>{text}</span>
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeNames = {
          water: '供水',
          gas: '燃气',
          electricity: '电力',
          telecom: '通信'
        };
        return <Tag color={getTypeColor(type)}>{typeNames[type as keyof typeof typeNames]}</Tag>;
      }
    },
    {
      title: '管径(mm)',
      dataIndex: 'diameter',
      key: 'diameter',
      render: (value: number) => <span style={{ color: '#fff' }}>{value}</span>
    },
    {
      title: '材质',
      dataIndex: 'material',
      key: 'material',
      render: (text: string) => <span style={{ color: '#fff' }}>{text}</span>
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusNames = {
          normal: '正常',
          warning: '警告',
          error: '故障'
        };
        return <Tag color={getStatusColor(status)}>{statusNames[status as keyof typeof statusNames]}</Tag>;
      }
    },
    {
      title: '长度(m)',
      dataIndex: 'length',
      key: 'length',
      render: (value: number) => <span style={{ color: '#fff' }}>{value}</span>
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: PipelineItem) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedPipeline(record);
              setDrawerVisible(true);
            }}
            style={{ color: '#1890ff' }}
          >
            查看详情
          </Button>
        </Space>
      )
    }
  ];

  const filteredPipelines = pipelines.filter(pipeline =>
    pipeline.name.toLowerCase().includes(searchText.toLowerCase()) ||
    pipeline.material.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="pipeline-overview">
      <Row gutter={[16, 16]}>
        {/* 地图区域 */}
        <Col xs={24} lg={16}>
          <Card title="上海市管网地图" className="map-card">
            <CesiumMap pipelines={shanghaiPipelines} />
          </Card>
        </Col>

        {/* 统计信息 */}
        <Col xs={24} lg={8}>
          <Card title="上海市管网统计" className="stats-card">
            <div className="stats-content">
              <div className="stat-item">
                <div className="stat-number">{pipelines.length}</div>
                <div className="stat-label">总管网数</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{pipelines.filter(p => p.type === 'water').length}</div>
                <div className="stat-label">供水管网</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{pipelines.filter(p => p.type === 'gas').length}</div>
                <div className="stat-label">燃气管网</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{pipelines.filter(p => p.type === 'electricity').length}</div>
                <div className="stat-label">电力管网</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{pipelines.filter(p => p.type === 'telecom').length}</div>
                <div className="stat-label">通信管网</div>
              </div>
            </div>
          </Card>

          {/* 搜索和筛选 */}
          <Card title="搜索筛选" className="search-card">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Search
                placeholder="搜索管网名称或材质"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: '100%' }}
              />
              <Button
                type="primary"
                icon={<FilterOutlined />}
                onClick={() => setFilterVisible(true)}
                style={{ width: '100%' }}
              >
                高级筛选
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* 管网列表 */}
      <Row>
        <Col span={24}>
          <Card title="管网列表" className="list-card">
            <Table
              columns={columns}
              dataSource={filteredPipelines}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
              }}
              className="pipeline-table"
            />
          </Card>
        </Col>
      </Row>

      {/* 详情抽屉 */}
      <Drawer
        title="管网详情"
        placement="right"
        width={400}
        open={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        className="pipeline-drawer"
      >
        {selectedPipeline && (
          <div className="pipeline-details">
            <div className="detail-item">
              <label>管网名称：</label>
              <span>{selectedPipeline.name}</span>
            </div>
            <div className="detail-item">
              <label>管网类型：</label>
              <Tag color={getTypeColor(selectedPipeline.type)}>
                {selectedPipeline.type === 'water' ? '供水' :
                 selectedPipeline.type === 'gas' ? '燃气' :
                 selectedPipeline.type === 'electricity' ? '电力' : '通信'}
              </Tag>
            </div>
            <div className="detail-item">
              <label>管径：</label>
              <span>{selectedPipeline.diameter}mm</span>
            </div>
            <div className="detail-item">
              <label>材质：</label>
              <span>{selectedPipeline.material}</span>
            </div>
            <div className="detail-item">
              <label>长度：</label>
              <span>{selectedPipeline.length}m</span>
            </div>
            <div className="detail-item">
              <label>安装日期：</label>
              <span>{selectedPipeline.installationDate}</span>
            </div>
            <div className="detail-item">
              <label>运行状态：</label>
              <Tag color={getStatusColor(selectedPipeline.status)}>
                {selectedPipeline.status === 'normal' ? '正常' :
                 selectedPipeline.status === 'warning' ? '警告' : '故障'}
              </Tag>
            </div>
          </div>
        )}
      </Drawer>

      {/* 高级筛选抽屉 */}
      <Drawer
        title="高级筛选"
        placement="right"
        width={400}
        open={filterVisible}
        onClose={() => setFilterVisible(false)}
        className="filter-drawer"
      >
        <Form layout="vertical">
          <Form.Item label="管网类型">
            <Select
              placeholder="选择管网类型"
              mode="multiple"
              options={[
                { label: '供水', value: 'water' },
                { label: '燃气', value: 'gas' },
                { label: '电力', value: 'electricity' },
                { label: '通信', value: 'telecom' }
              ]}
            />
          </Form.Item>
          <Form.Item label="运行状态">
            <Select
              placeholder="选择运行状态"
              mode="multiple"
              options={[
                { label: '正常', value: 'normal' },
                { label: '警告', value: 'warning' },
                { label: '故障', value: 'error' }
              ]}
            />
          </Form.Item>
          <Form.Item label="材质">
            <Select
              placeholder="选择材质"
              mode="multiple"
              options={[
                { label: '钢管', value: '钢管' },
                { label: 'PE管', value: 'PE管' },
                { label: 'PVC管', value: 'PVC管' },
                { label: 'HDPE管', value: 'HDPE管' }
              ]}
            />
          </Form.Item>
          <Form.Item>
            <Button type="primary" style={{ width: '100%' }}>
              应用筛选
            </Button>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
};

export default PipelineOverview;
