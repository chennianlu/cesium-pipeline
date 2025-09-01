import React, { useEffect, useRef, useState } from 'react';
import * as Cesium from 'cesium';
import {
  initCesiumViewer,
  addAlertMarker,
  load3DTileset,
  addPipeline
} from '../utils/cesium';
import type { Pipeline } from '../types';
import { shanghaiPipelines } from '../data/shanghaiPipelines';

interface CesiumMapProps {
  onViewerReady?: (viewer: Cesium.Viewer) => void;
  pipelines?: Pipeline[];
  alerts?: any[];
  show3DTiles?: boolean;
  showAnalysis?: boolean;
}

const CesiumMap: React.FC<CesiumMapProps> = ({ 
  onViewerReady, 
  alerts = [],
  show3DTiles = false,
  pipelines = shanghaiPipelines
}) => {
  const cesiumContainerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!cesiumContainerRef.current) return;

    // 添加全局错误处理来忽略 Cesium 的网络错误
    const originalConsoleError = console.error;
    console.error = (...args) => {
      const message = args.join(' ');
      // 忽略 Cesium 的网络相关错误
      if (message.includes('Unexpected token') || 
          message.includes('not valid JSON') ||
          message.includes('source image could not be decoded') ||
          message.includes('fetch') ||
          message.includes('network') ||
          message.includes('<!doctype') ||
          message.includes('ApproximateTerrainHeights') ||
          message.includes('Iau2006XysData') ||
          message.includes('Resource.fetchJson')) {
        return;
      }
      originalConsoleError.apply(console, args);
    };

    // 添加全局 Promise 错误处理
    const originalAddEventListener = window.addEventListener;
    window.addEventListener = (type: string, listener: EventListener | EventListenerObject, options?: boolean | AddEventListenerOptions) => {
      if (type === 'unhandledrejection') {
        const wrappedListener = (event: Event) => {
          const rejectionEvent = event as PromiseRejectionEvent;
          const reason = rejectionEvent.reason;
          
          // 过滤 Cesium 相关的 Promise 错误
          if (reason && typeof reason === 'object' && 'message' in reason) {
            const message = reason.message;
            if (message.includes('Unexpected token') || 
                message.includes('not valid JSON') ||
                message.includes('<!doctype') ||
                message.includes('ApproximateTerrainHeights') ||
                message.includes('Iau2006XysData') ||
                message.includes('Resource.fetchJson')) {
              event.preventDefault();
              return;
            }
          }
          
          if (typeof listener === 'function') {
            listener.call(window, event);
          } else if (listener && typeof listener === 'object' && 'handleEvent' in listener) {
            listener.handleEvent(event);
          }
        };
        return originalAddEventListener.call(window, type, wrappedListener, options);
      }
      return originalAddEventListener.call(window, type, listener, options);
    };

    // 初始化 Cesium Viewer
    const initViewer = () => {
      try {
        setIsLoading(true);
        setHasError(false);

        // 使用完整的配置
        const viewer = initCesiumViewer(cesiumContainerRef.current!);

        // 禁用场景中的外部资源加载
        if (viewer.scene.skyAtmosphere) {
          viewer.scene.skyAtmosphere.show = false;
        }
        if (viewer.scene.fog) {
          viewer.scene.fog.enabled = false;
        }
        if (viewer.scene.sun) {
          viewer.scene.sun.show = false;
        }
        if (viewer.scene.moon) {
          viewer.scene.moon.show = false;
        }
        if (viewer.scene.skyBox) {
          viewer.scene.skyBox.show = false;
        }

        // 设置初始视角到上海
        viewer.camera.setView({
          destination: Cesium.Cartesian3.fromDegrees(
            121.4737, // 上海经度
            31.2304,  // 上海纬度
            10000     // 高度
          ),
          orientation: {
            heading: 0,
            pitch: -Math.PI / 2,
            roll: 0
          }
        });

        // 加载上海市的3D Tiles
        if (show3DTiles) {
          // 加载本地上海市3D城市模型
          load3DTileset(viewer, '/3DT/tileset.json', {
            position: { longitude: 121.4737, latitude: 31.2304, height: 0 }
          }).catch((error: any) => {
            console.error('Failed to load 3D Tiles:', error);
          });
        }

        // 管网分析
        // if (showAnalysis && pipelines.length > 0) {
        //   analyzePipelineNetwork(viewer, pipelines);
        // }

        // 添加预警标记
        alerts.forEach((alert: any) => {
          addAlertMarker(viewer, alert);
        });

        // 添加上海市管线
        if (pipelines && pipelines.length > 0) {
          pipelines.forEach((pipeline: Pipeline) => {
            addPipeline(viewer, pipeline);
          });
        }

        viewerRef.current = viewer;
        setIsLoading(false);
        
        // 通知父组件viewer已就绪
        if (onViewerReady) {
          onViewerReady(viewer);
        }

        console.log('Cesium 地图初始化成功');
      } catch (error: unknown) {
        console.error('初始化 Cesium Viewer 失败:', error);
        setHasError(true);
        setIsLoading(false);
      }
    };

    // 延迟初始化，给 Cesium 一些时间加载
    const timer = setTimeout(() => {
      initViewer();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (viewerRef.current) {
        viewerRef.current.destroy();
      }
      // 恢复原始的 console.error 和 addEventListener
      console.error = originalConsoleError;
      window.addEventListener = originalAddEventListener;
    };
  }, [show3DTiles]);

  // 如果加载失败，显示简单的 3D 地球模拟
  if (hasError) {
    return (
      <div 
        style={{ 
          width: '100%', 
          height: '100%',
          borderRadius: '8px',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}
      >
        {/* 简单的 3D 地球模拟 */}
        <div
          style={{
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #4facfe 0%, #00f2fe 100%)',
            boxShadow: '0 0 50px rgba(79, 172, 254, 0.5)',
            animation: 'rotate 20s linear infinite',
            position: 'relative'
          }}
        >
          {/* 大陆轮廓 */}
          <div
            style={{
              position: 'absolute',
              top: '20%',
              left: '30%',
              width: '40%',
              height: '30%',
              background: '#2d5a27',
              borderRadius: '50%',
              opacity: 0.8
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '60%',
              left: '20%',
              width: '25%',
              height: '20%',
              background: '#2d5a27',
              borderRadius: '50%',
              opacity: 0.8
            }}
          />
        </div>
        
        {/* 城市标记 */}
        <div
          style={{
            position: 'absolute',
            top: '25%',
            left: '35%',
            width: '8px',
            height: '8px',
            background: '#ff4757',
            borderRadius: '50%',
            boxShadow: '0 0 10px #ff4757'
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '65%',
            left: '25%',
            width: '8px',
            height: '8px',
            background: '#2ed573',
            borderRadius: '50%',
            boxShadow: '0 0 10px #2ed573'
          }}
        />
        
        {/* 标题 */}
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'white',
            textAlign: 'center',
            fontSize: '14px'
          }}
        >
          <div>🌍 智慧管网管理平台</div>
          <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '5px' }}>
            3D 地球视图
          </div>
        </div>

        <style>
          {`
            @keyframes rotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );
  }

  return (
    <div 
      ref={cesiumContainerRef} 
      style={{ 
        width: '100vw', 
        height: '100vh',
        borderRadius: '8px',
        overflow: 'hidden',
        background: isLoading ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
        position: 'relative'
      }} 
    >
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            textAlign: 'center',
            zIndex: 1000
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>🌍</div>
          <div>正在加载 3D 地球...</div>
        </div>
      )}
    </div>
  );
};

export default CesiumMap;
