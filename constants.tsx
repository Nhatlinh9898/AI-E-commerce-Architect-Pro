
import React from 'react';
import { 
  Globe, Smartphone, Monitor, Share2, 
  Zap, Shield, Package, ShoppingCart, CreditCard,
  Brain, Bot, BarChart3, 
  Database, Server, HardDrive, 
  Cloud, Box, Settings, FileCode,
  Cpu, Activity, DatabaseBackup, Send, Terminal,
  FolderOpen, Coffee, FileJson, Layers,
  Truck, Building2, Factory, TrendingUp, BarChart, Store
} from 'lucide-react';
import { LayerType } from './types';

export const COLORS = {
  [LayerType.FRONTEND]: '#38bdf8', // Light Blue
  [LayerType.GATEWAY]: '#f472b6',  // Pink
  [LayerType.BACKEND]: '#fbbf24',  // Amber
  [LayerType.AI]: '#a78bfa',       // Purple
  [LayerType.DATA]: '#34d399',      // Emerald
  [LayerType.INFRA]: '#94a3b8'      // Slate
};

export const LAYER_LABELS = {
  [LayerType.FRONTEND]: 'Phát triển Đa nền tảng (Frontend)',
  [LayerType.GATEWAY]: 'Cổng kết nối (API Gateway)',
  [LayerType.BACKEND]: 'Kiến trúc Microservices',
  [LayerType.AI]: 'Lớp Trí tuệ Nhân tạo (AI Layer)',
  [LayerType.DATA]: 'Cơ sở dữ liệu & Lưu trữ',
  [LayerType.INFRA]: 'Triển khai & Vận hành (DevOps)'
};

export const getIcon = (iconName: string, size = 20, color = 'currentColor') => {
  const icons: Record<string, React.ReactNode> = {
    web: <Globe size={size} color={color} />,
    mobile: <Smartphone size={size} color={color} />,
    desktop: <Monitor size={size} color={color} />,
    social: <Share2 size={size} color={color} />,
    gateway: <Zap size={size} color={color} />,
    auth: <Shield size={size} color={color} />,
    product: <Package size={size} color={color} />,
    order: <ShoppingCart size={size} color={color} />,
    payment: <CreditCard size={size} color={color} />,
    recommend: <Brain size={size} color={color} />,
    chatbot: <Bot size={size} color={color} />,
    analysis: <BarChart3 size={size} color={color} />,
    sql: <Database size={size} color={color} />,
    nosql: <HardDrive size={size} color={color} />,
    storage: <Cloud size={size} color={color} />,
    container: <Box size={size} color={color} />,
    infra: <Settings size={size} color={color} />,
    code: <FileCode size={size} color={color} />,
    cpu: <Cpu size={size} color={color} />,
    ingest: <DatabaseBackup size={size} color={color} />,
    train: <Activity size={size} color={color} />,
    deploy: <Send size={size} color={color} />,
    terminal: <Terminal size={size} color={color} />,
    folder: <FolderOpen size={size} color={color} />,
    python: <Coffee size={size} color={color} />,
    json: <FileJson size={size} color={color} />,
    layers: <Layers size={size} color={color} />,
    logistics: <Truck size={size} color={color} />,
    vendor: <Building2 size={size} color={color} />,
    factory: <Factory size={size} color={color} />,
    growth: <TrendingUp size={size} color={color} />,
    chart: <BarChart size={size} color={color} />,
    marketplace: <Store size={size} color={color} />
  };
  return icons[iconName] || <Settings size={size} color={color} />;
};
