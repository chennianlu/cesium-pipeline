# Stagewise MCP 配置指南

## 已完成的配置

1. **已安装依赖**: stagewise@0.8.0
2. **配置文件**: 
   - `cursor.json` - Cursor编辑器MCP配置
   - `mcp.json` - MCP服务器配置

## 配置说明

### cursor.json
配置了Cursor编辑器使用stagewise作为MCP服务器：
- 命令: `npx stagewise -p 3001 -a 5173`
- 端口: 3001 (stagewise代理端口)
- 应用端口: 5173 (Vite开发服务器端口)
- 工作目录: 当前项目根目录
- 自动启动: 启用

### mcp.json
配置了MCP服务器的基本设置：
- 命令: `npx stagewise server`
- 环境: development
- 工作目录: 当前项目根目录
- 自动启动: 启用

## 使用方法

1. **启动开发服务器**:
   ```bash
   npm run dev
   ```

2. **启动stagewise MCP服务器**:
   ```bash
   npx stagewise -p 3001 -a 5173
   ```

3. **在Cursor编辑器中**:
   - 确保cursor.json配置文件在项目根目录
   - Cursor会自动检测并连接stagewise MCP服务器
   - 使用Ctrl+Shift+P打开命令面板，输入"MCP"查看可用功能

## 端口说明
- `5173`: Vite开发服务器（前端应用）
- `3001`: Stagewise代理服务器（MCP服务）

## 验证配置

运行以下命令验证配置：
```bash
# 检查stagewise安装
npm list stagewise

# 测试stagewise命令
npx stagewise --help
```

配置已完成，现在可以在Cursor编辑器中使用stagewise的AI编码助手功能了。