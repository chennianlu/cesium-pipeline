import * as Cesium from 'cesium';
import type { Position } from '../types';

// Cesium 访问令牌配置
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzYzY0ZDJjNS0yMTZmLTQxYWItYThjMC0zYzg3ZWUwM2MxMWQiLCJpZCI6MTY0NzYxLCJpYXQiOjE2OTM5NjcwODF9.Oz8TUtoDCn_MSMVBEnUNWJhBVdUbO9cxM96fHow2E_U';

// 初始化 Cesium Viewer
export const initCesiumViewer = (container: HTMLElement) => {
  const viewer = new Cesium.Viewer(container, {
    terrainProvider: new Cesium.EllipsoidTerrainProvider(),
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    animation: false,
    timeline: false,
    fullscreenButton: false,
    infoBox: false,
    selectionIndicator: false,
    scene3DOnly: true,
    shouldAnimate: true,
  });

  // 设置默认视角到上海市上空
  viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(121.4737, 31.2304, 1000000),
    orientation: {
      heading: 0,
      pitch: -90,
      roll: 0
    }
  });

  // 启用深度测试
  viewer.scene.globe.enableLighting = true;
  viewer.scene.globe.depthTestAgainstTerrain = true;

  // 添加基础影像图层 - 使用卫星影像作为基础地图
  const imageryProvider = new Cesium.UrlTemplateImageryProvider({
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    maximumLevel: 19,
    credit: '© Esri, Maxar, Earthstar Geographics, and the GIS User Community'
  });
  
  viewer.imageryLayers.addImageryProvider(imageryProvider);

  // 添加街道标签图层
  const labelProvider = new Cesium.UrlTemplateImageryProvider({
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    maximumLevel: 19,
    credit: '© Esri'
  });
  
  viewer.imageryLayers.addImageryProvider(labelProvider);

  return viewer;
};

// 3D Tiles 加载功能
export const load3DTileset = async (viewer: any, url: any, options: any = {}) => {
  console.log('load3DTileset called with:', { url, options });
  try {
    console.log('Loading 3D Tileset from URL:', url);
    const tileset = await Cesium.Cesium3DTileset.fromUrl(url);
    console.log('3D Tileset loaded successfully:', tileset);

    viewer.scene.primitives.add(tileset);
    
    // 定位到 tileset
    if (options.position) {
      await viewer.zoomTo(tileset);
    }

    return tileset;
  } catch (error) {
    console.error('Failed to load 3D Tileset:', error);
    throw error;
  }
};

// 管网分析功能
// export const analyzePipelineNetwork = (viewer: any, pipelines: any) => {
//   // 创建管网网络分析图层
//   const analysisLayer = viewer.entities.add({
//     name: '管网分析图层',
//     show: true
//   });
//
//   // 分析管网连通性
//   const connectedComponents = findConnectedComponents(pipelines);
//   
//   // 为每个连通分量设置不同颜色
//   connectedComponents.forEach((component) => {
//     // const color = getColorByIndex(index) as any;
//     component.forEach(pipeline => {
//       addPipeline(viewer, {
//         ...pipeline,
//         status: 'normal'
//       });
//     });
//   });
//
//   return analysisLayer;
// };

// 查找连通分量
// const findConnectedComponents = (pipelines: any[]): any[] => {
//   const graph = new Map<string, string[]>();
//   const visited = new Set<string>();
//   const components: any[] = [];
//
//   // 构建图
//   pipelines.forEach(pipeline => {
//     const startKey = `${pipeline.startPosition.longitude},${pipeline.startPosition.latitude}`;
//     const endKey = `${pipeline.endPosition.longitude},${pipeline.endPosition.latitude}`;
//     
//     if (!graph.has(startKey)) graph.set(startKey, []);
//     if (!graph.has(endKey)) graph.set(endKey, []);
//     
//     graph.get(startKey)!.push(endKey);
//     graph.get(endKey)!.push(startKey);
//   });
//
//   // DFS 查找连通分量
//   const dfs = (node: string, component: any[]) => {
//     visited.add(node);
//     
//     const [lon, lat] = node.split(',').map(Number);
//     const connectedPipelines = pipelines.filter(p => 
//       (p.startPosition.longitude === lon && p.startPosition.latitude === lat) ||
//       (p.endPosition.longitude === lon && p.endPosition.latitude === lat)
//     );
//     
//     component.push(...connectedPipelines);
//     
//     graph.get(node)?.forEach(neighbor => {
//       if (!visited.has(neighbor)) {
//         dfs(neighbor, component);
//       }
//     });
//   };
//
//   // 遍历所有节点
//   graph.forEach((_, node) => {
//     if (!visited.has(node)) {
//       const component: any[] = [];
//       dfs(node, component);
//       components.push(component);
//     }
//   });
//
//   return components;
// };

// 根据索引获取颜色
// const getColorByIndex = (index: number): Cesium.Color => {
  // const colors = [
  //   Cesium.Color.RED,
  //   Cesium.Color.BLUE,
  //   Cesium.Color.GREEN,
  //   Cesium.Color.YELLOW,
  //   Cesium.Color.CYAN,
  //   Cesium.Color.MAGENTA,
  //   Cesium.Color.ORANGE,
  //   Cesium.Color.PURPLE
  // ];
  // return colors[index % colors.length];
// };

// 位置转换工具
export const positionToCartesian = (position: Position): Cesium.Cartesian3 => {
  return Cesium.Cartesian3.fromDegrees(
    position.longitude,
    position.latitude,
    position.height || 0
  );
};

export const cartesianToPosition = (cartesian: Cesium.Cartesian3): Position => {
  const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
  return {
    longitude: Cesium.Math.toDegrees(cartographic.longitude),
    latitude: Cesium.Math.toDegrees(cartographic.latitude),
    height: cartographic.height
  };
};

// 视图控制
export const setViewState = (viewer: any, viewState: any) => {
  viewer.camera.setView({
    destination: positionToCartesian(viewState.position),
    orientation: {
      heading: viewState.heading,
      pitch: viewState.pitch,
      roll: viewState.roll
    }
  });
};

export const getCurrentViewState = (viewer: any): any => {
  const position = cartesianToPosition(viewer.camera.position);
  return {
    position,
    heading: viewer.camera.heading,
    pitch: viewer.camera.pitch,
    roll: viewer.camera.roll
  };
};

// 管网实体管理
export const addPipeline = (viewer: any, pipeline: any) => {

  // 计算管线高度（稍微高于地面）
  const heightOffset = 2.0; // 2米高度偏移
  const startPosWithHeight = Cesium.Cartesian3.fromDegrees(
    pipeline.startPosition.longitude,
    pipeline.startPosition.latitude,
    (pipeline.startPosition.height || 0) + heightOffset
  );
  const endPosWithHeight = Cesium.Cartesian3.fromDegrees(
    pipeline.endPosition.longitude,
    pipeline.endPosition.latitude,
    (pipeline.endPosition.height || 0) + heightOffset
  );

  // 根据管线类型和直径计算线宽
  const baseWidth = 3.0; // 基础线宽
  const widthMultiplier = Math.log(pipeline.diameter / 50 + 1) + 1; // 直径影响系数
  const lineWidth = baseWidth * widthMultiplier;

  // 创建管道线
  viewer.entities.add({
    id: `pipeline-${pipeline.id}`,
    name: pipeline.name,
    polyline: {
      positions: [startPosWithHeight, endPosWithHeight],
      width: lineWidth,
      material: getPipelineMaterial(pipeline.type, pipeline.status) as any,
      clampToGround: false,
      heightReference: Cesium.HeightReference.NONE,
      arcType: Cesium.ArcType.GEODESIC
    },
    label: {
      text: `${pipeline.name} (${pipeline.diameter}mm)`,
      font: '12pt sans-serif',
      fillColor: Cesium.Color.WHITE,
      outlineColor: Cesium.Color.BLACK,
      outlineWidth: 2,
      style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      pixelOffset: new Cesium.Cartesian2(0, -15),
      showBackground: true,
      backgroundColor: Cesium.Color.BLACK.withAlpha(0.8),
      backgroundPadding: new Cesium.Cartesian2(8, 6),
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
      scale: 0.8
    },
    description: `<div style="max-width: 300px;">
      <h3>${pipeline.name}</h3>
      <p><strong>类型:</strong> ${getPipelineTypeName(pipeline.type)}</p>
      <p><strong>直径:</strong> ${pipeline.diameter}mm</p>
      <p><strong>材质:</strong> ${pipeline.material}</p>
      <p><strong>状态:</strong> ${getStatusName(pipeline.status)}</p>
      <p><strong>安装日期:</strong> ${pipeline.installationDate}</p>
      <p><strong>最后维护:</strong> ${pipeline.lastMaintenance}</p>
    </div>`
  });

  return;
};

// 获取管线类型中文名称
const getPipelineTypeName = (type: string): string => {
  switch (type) {
    case 'water': return '供水管网';
    case 'gas': return '燃气管网';
    case 'electricity': return '电力管网';
    case 'telecom': return '通信管网';
    default: return type;
  }
};

// 获取状态中文名称
const getStatusName = (status: string): string => {
  switch (status) {
    case 'normal': return '正常';
    case 'warning': return '警告';
    case 'error': return '故障';
    default: return status;
  }
};

// 设备实体管理
export const addDevice = (viewer: any, device: any) => {
  const position = positionToCartesian(device.position);

  const entity = viewer.entities.add({
    id: `device-${device.id}`,
    name: device.name,
    position: position,
    billboard: {
      image: getDeviceIcon(device.type, device.status),
      scale: 0.5,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      heightReference: Cesium.HeightReference.CLAMP_TO_GROUND
    },
    label: {
      text: device.name,
      font: '10pt sans-serif',
      fillColor: Cesium.Color.WHITE,
      outlineColor: Cesium.Color.BLACK,
      outlineWidth: 1,
      style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      pixelOffset: new Cesium.Cartesian2(0, -30),
      showBackground: true,
      backgroundColor: Cesium.Color.BLACK.withAlpha(0.7),
      backgroundPadding: new Cesium.Cartesian2(5, 3),
      disableDepthTestDistance: Number.POSITIVE_INFINITY
    }
  });

  return entity as any;
};

// 材质和图标辅助函数
export const getPipelineMaterial = (type: string, status: string): Cesium.Material => {
  let color: Cesium.Color;
  
  switch (type) {
      case 'water':
        color = Cesium.Color.fromCssColorString('#00BFFF'); // 深蓝色
        break;
      case 'gas':
        color = Cesium.Color.fromCssColorString('#FFD700'); // 金黄色
        break;
      case 'electricity':
        color = Cesium.Color.fromCssColorString('#FF4500'); // 橙红色
        break;
      case 'telecom':
        color = Cesium.Color.fromCssColorString('#32CD32'); // 亮绿色
        break;
      default:
        color = Cesium.Color.WHITE;
    }

    if (status === 'warning') {
      color = color.withAlpha(0.7);
    } else if (status === 'error') {
      color = Cesium.Color.RED;
    }

  // 创建带光晕效果的管线材质
  return Cesium.Material.fromType('PolylineGlow', {
    glowPower: 0.2,
    color: color,
    taperPower: 0.5
  });
};

export const getDeviceIcon = (type: string, status: string): string => {
  // 这里应该返回实际的图标 URL
  // 暂时使用颜色编码的圆形
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;

  let color: string;
  switch (type) {
    case 'sensor':
      color = '#00ff00';
      break;
    case 'camera':
      color = '#0000ff';
      break;
    case 'flowmeter':
      color = '#ffff00';
      break;
    case 'pressure':
      color = '#ff00ff';
      break;
    default:
      color = '#ffffff';
  }

  if (status === 'offline') {
    color = '#888888';
  } else if (status === 'error') {
    color = '#ff0000';
  }

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(16, 16, 12, 0, 2 * Math.PI);
  ctx.fill();

  return canvas.toDataURL();
};

// 监测预警功能
export const addAlertMarker = (viewer: Cesium.Viewer, alert: any): void => {
  if (!alert.position) return;

  const position = positionToCartesian(alert.position);
  
  const entity = viewer.entities.add({
    id: `alert-${alert.id}`,
    name: alert.title,
    position: position,
    billboard: {
      image: getAlertIcon(alert.severity),
      scale: 0.8,
      horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
      verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
      heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      color: getAlertColor(alert.severity)
    },
    label: {
      text: alert.title,
      font: '12pt sans-serif',
      fillColor: Cesium.Color.WHITE,
      outlineColor: Cesium.Color.BLACK,
      outlineWidth: 2,
      style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      pixelOffset: new Cesium.Cartesian2(0, -40),
      showBackground: true,
      backgroundColor: Cesium.Color.BLACK.withAlpha(0.8),
      backgroundPadding: new Cesium.Cartesian2(8, 6),
      disableDepthTestDistance: Number.POSITIVE_INFINITY
    },
    description: `<div style="max-width: 300px;">
      <h3>${alert.title}</h3>
      <p><strong>类型:</strong> ${alert.type}</p>
      <p><strong>严重程度:</strong> ${alert.severity}</p>
      <p><strong>时间:</strong> ${new Date(alert.timestamp).toLocaleString()}</p>
      <p>${alert.message}</p>
    </div>`
  });

  return entity as any;
};

// 获取预警图标
const getAlertIcon = (severity: string): string => {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  let color: string;
  switch (severity) {
    case 'critical':
      color = '#ff0000';
      break;
    case 'high':
      color = '#ff6b00';
      break;
    case 'medium':
      color = '#ffcc00';
      break;
    case 'low':
      color = '#00ff00';
      break;
    default:
      color = '#ffffff';
  }

  // 绘制警告三角形
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(32, 10);
  ctx.lineTo(54, 54);
  ctx.lineTo(10, 54);
  ctx.closePath();
  ctx.fill();

  // 绘制感叹号
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(30, 20, 4, 20);
  ctx.fillRect(30, 45, 4, 4);

  return canvas.toDataURL();
};

// 获取预警颜色
const getAlertColor = (severity: string): Cesium.Color => {
  switch (severity) {
    case 'critical':
      return Cesium.Color.RED;
    case 'high':
      return Cesium.Color.ORANGE;
    case 'medium':
      return Cesium.Color.YELLOW;
    case 'low':
      return Cesium.Color.GREEN;
    default:
      return Cesium.Color.WHITE;
  }
};

// 事件处理
export const addEntityClickListener = (
  viewer: any,
  callback: any
) => {
  viewer.screenSpaceEventHandler.setInputAction((event: any) => {
    const pickedObject = viewer.scene.pick(event.position);
    if (Cesium.defined(pickedObject) && pickedObject.id) {
      callback(pickedObject.id);
    }
  }, Cesium.ScreenSpaceEventType.LEFT_CLICK as any);
};

// 图层可见性控制
export const setLayerVisibility = (
  viewer: any,
  layerId: any,
  visible: any
) => {
  const entities = viewer.entities.values;
  entities.forEach((entity: any) => {
    if (entity.id && entity.id.toString().startsWith(layerId)) {
      entity.show = visible;
    }
  });
};

// 清除图层
export const clearLayer = (viewer: any, layerId: any) => {
  const entities = viewer.entities.values;
  const entitiesToRemove: Cesium.Entity[] = [];
  
  entities.forEach((entity: any) => {
    if (entity.id && entity.id.toString().startsWith(layerId)) {
      entitiesToRemove.push(entity);
    }
  });

  entitiesToRemove.forEach(entity => {
    viewer.entities.remove(entity);
  });
};

// 高亮实体
export const highlightEntity = (viewer: any, entityId: any) => {
  const entity = viewer.entities.getById(entityId);
  if (entity) {
    // 移除之前的高亮
    viewer.entities.values.forEach((e: any) => {
      if (e.polyline) {
      e.polyline.width = (e.polyline.width as any).getValue() || 2;
    }
    });

    // 高亮当前实体
    if (entity.polyline) {
      entity.polyline.width = 8 as any;
    }
  }
};

// 相机动画
export const flyToEntity = (viewer: any, entityId: any) => {
  const entity = viewer.entities.getById(entityId);
  if (entity) {
    viewer.camera.flyTo({
      destination: (entity.position as any)?.getValue(Cesium.JulianDate.now()) || viewer.camera.position,
      duration: 2.0
    } as any);
  }
};

// 管网剖面分析
export const createPipelineProfile = (viewer: any, pipeline: any) => {
  const startPos = positionToCartesian(pipeline.startPosition);
  const endPos = positionToCartesian(pipeline.endPosition);
  
  // 计算剖面线
  const profilePositions = [];
  const steps = 100;
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const position = Cesium.Cartesian3.lerp(startPos, endPos, t, new Cesium.Cartesian3());
    profilePositions.push(position);
  }
  
  // 创建剖面可视化
  const profileEntity = viewer.entities.add({
    name: `${pipeline.name} 剖面`,
    polyline: {
      positions: profilePositions,
      width: 3,
      material: Cesium.Color.RED.withAlpha(0.8),
      clampToGround: false
    }
  });
  
  return profileEntity;
};

// 地面开挖模拟
export const simulateGroundExcavation = (viewer: any, position: any, radius: any) => {
  const center = positionToCartesian(position);
  
  // 创建开挖区域可视化
  const excavationEntity = viewer.entities.add({
    name: '开挖区域',
    position: center,
    ellipse: {
      semiMinorAxis: radius,
      semiMajorAxis: radius,
      material: Cesium.Color.RED.withAlpha(0.3),
      height: 0,
      extrudedHeight: -10, // 向下开挖10米
      outline: true,
      outlineColor: Cesium.Color.RED,
      outlineWidth: 2
    }
  });
  
  return excavationEntity;
};
