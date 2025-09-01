import React, { useState } from 'react';
import { Button, Card, Select, Slider, Switch, Space, Typography } from 'antd';
import { 
  BarChartOutlined, 
  ProfileOutlined, 
  EyeOutlined, 
  EyeInvisibleOutlined,
  PlayCircleOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

interface PipelineAnalysisPanelProps {
  onAnalysisTypeChange?: (type: string) => void;
  onProfileAnalysis?: (pipelineId: string) => void;
  onExcavationSimulation?: (position: { longitude: number; latitude: number }, radius: number) => void;
  onVisibilityToggle?: (layer: string, visible: boolean) => void;
}

const PipelineAnalysisPanel: React.FC<PipelineAnalysisPanelProps> = ({
  onAnalysisTypeChange,
  onProfileAnalysis,
  onExcavationSimulation,
  onVisibilityToggle
}) => {
  const [analysisType, setAnalysisType] = useState('connectivity');
  const [excavationRadius, setExcavationRadius] = useState(50);
  const [layersVisible, setLayersVisible] = useState({
    water: true,
    gas: true,
    electricity: true,
    telecom: true
  });

  const handleAnalysisTypeChange = (type: string) => {
    setAnalysisType(type);
    onAnalysisTypeChange?.(type);
  };

  const handleLayerVisibility = (layer: string, visible: boolean) => {
    setLayersVisible(prev => ({ ...prev, [layer]: visible }));
    onVisibilityToggle?.(layer, visible);
  };

  const handleProfileAnalysis = () => {
    // 这里可以选择具体的管网进行剖面分析
    onProfileAnalysis?.('pipeline-001');
  };

  const handleExcavationSimulation = () => {
    // 模拟在北京位置进行地面开挖
    onExcavationSimulation?.(
      { longitude: 116.3974, latitude: 39.9093 },
      excavationRadius
    );
  };

  return (
    <Card 
      title={
        <Space>
          <BarChartOutlined style={{ color: '#1890ff' }} />
          <span style={{ color: '#e6f7ff', textShadow: '0 2px 8px rgba(24, 144, 255, 0.6)' }}>管网分析工具</span>
        </Space>
      }
      style={{ 
        width: 300, 
        background: 'linear-gradient(135deg, rgba(0, 21, 41, 0.8) 0%, rgba(0, 51, 102, 0.8) 100%)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(24, 144, 255, 0.4)',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.1)'
      }}
      styles={{
        header: {
          background: 'linear-gradient(135deg, rgba(24, 144, 255, 0.3), rgba(47, 84, 235, 0.4))',
          borderBottom: '1px solid rgba(24, 144, 255, 0.5)',
          borderRadius: '12px 12px 0 0'
        },
        body: { 
          padding: '16px',
          background: 'transparent'
        }
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <Title level={5} style={{ marginBottom: 8, color: '#e6f7ff', textShadow: '0 2px 4px rgba(24, 144, 255, 0.6)' }}>分析类型</Title>
        <Select
          value={analysisType}
          onChange={handleAnalysisTypeChange}
          style={{ width: '100%' }}
          dropdownStyle={{
            background: 'linear-gradient(135deg, rgba(0, 21, 41, 0.95) 0%, rgba(0, 51, 102, 0.95) 100%)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(24, 144, 255, 0.4)',
            borderRadius: '8px'
          }}
        >
          <Option value="connectivity">管网连通性分析</Option>
          <Option value="flow">流向分析</Option>
          <Option value="pressure">压力分析</Option>
          <Option value="age">管网年限分析</Option>
        </Select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Title level={5} style={{ marginBottom: 8, color: '#e6f7ff', textShadow: '0 2px 4px rgba(24, 144, 255, 0.6)' }}>图层显示</Title>
        <Space direction="vertical" style={{ width: '100%' }}>
          {Object.entries(layersVisible).map(([layer, visible]) => (
            <div key={layer} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center' 
            }}>
              <Text style={{ color: '#e6f7ff', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>{getLayerName(layer)}管网</Text>
              <Switch
                size="small"
                checked={visible}
                onChange={(checked) => handleLayerVisibility(layer, checked)}
                checkedChildren={<EyeOutlined />}
                unCheckedChildren={<EyeInvisibleOutlined />}
              />
            </div>
          ))}
        </Space>
      </div>

      <div style={{ marginBottom: 16 }}>
        <Title level={5} style={{ marginBottom: 8, color: '#e6f7ff', textShadow: '0 2px 4px rgba(24, 144, 255, 0.6)' }}>剖面分析</Title>
        <Button 
          type="primary" 
          icon={<ProfileOutlined />} 
          onClick={handleProfileAnalysis}
          style={{ 
            width: '100%',
            background: 'linear-gradient(135deg, #1890ff, #096dd9)',
            border: '1px solid rgba(24, 144, 255, 0.6)',
            boxShadow: '0 4px 12px rgba(24, 144, 255, 0.3)',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
          }}
        >
          执行剖面分析
        </Button>
      </div>

      <div>
        <Title level={5} style={{ marginBottom: 8, color: '#e6f7ff', textShadow: '0 2px 4px rgba(24, 144, 255, 0.6)' }}>地面开挖模拟</Title>
        <div style={{ marginBottom: 8 }}>
          <Text style={{ color: '#e6f7ff', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>开挖半径: {excavationRadius}米</Text>
        </div>
        <Slider
          min={10}
          max={200}
          value={excavationRadius}
          onChange={setExcavationRadius}
          style={{ marginBottom: 12 }}
        />
        <Button 
          type="default" 
          icon={<PlayCircleOutlined />} 
          onClick={handleExcavationSimulation}
          style={{ 
            width: '100%',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.2))',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: '#e6f7ff',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
          }}
        >
          开始开挖模拟
        </Button>
      </div>

      <div style={{ 
        marginTop: 16, 
        padding: '12px', 
        background: 'linear-gradient(135deg, rgba(24, 144, 255, 0.1), rgba(47, 84, 235, 0.2))',
        backdropFilter: 'blur(5px)',
        border: '1px solid rgba(24, 144, 255, 0.3)',
        borderRadius: '6px',
        boxShadow: 'inset 0 0 10px rgba(24, 144, 255, 0.1)'
      }}>
        <Text style={{ 
          fontSize: '12px', 
          color: 'rgba(230, 247, 255, 0.8)',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
        }}>
          提示: 选择分析类型后，系统会自动对管网数据进行相应分析并可视化展示结果。
        </Text>
      </div>
    </Card>
  );
};

// 辅助函数：获取图层名称
const getLayerName = (layer: string): string => {
  const layerNames: Record<string, string> = {
    water: '供水',
    gas: '燃气',
    electricity: '电力',
    telecom: '通信'
  };
  return layerNames[layer] || layer;
};

export default PipelineAnalysisPanel;