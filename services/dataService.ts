
import { ArchitectureData, LayerType } from '../types';

export const getArchitectureData = (): ArchitectureData => {
  const nodeW = 220;
  const nodeH = 70;
  const spacingX = 260;
  const spacingY = 130;
  const startX = 100;

  return {
    nodes: [
      // Frontend Layer
      { id: 'hybrid_web', label: 'Hybrid Marketplace', icon: 'marketplace', description: 'Giao diện hợp nhất doanh nghiệp & creator.', layer: LayerType.FRONTEND, x: startX, y: 50, width: nodeW, height: nodeH, subItems: ['Next.js', 'Shared UI'] },
      { id: 'gov_portal', label: 'Governance Hub', icon: 'layers', description: 'Cổng bình chọn và quản trị cộng đồng.', layer: LayerType.FRONTEND, x: startX + spacingX, y: 50, width: nodeW, height: nodeH, subItems: ['Voting Sys'] },

      // API Gateway / K8s Ingress
      { id: 'k8s_ingress', label: 'K8s Ingress Gateway', icon: 'gateway', description: 'API Gateway điều phối traffic đa luồng.', layer: LayerType.GATEWAY, x: startX + spacingX * 0.5, y: 50 + spacingY, width: nodeW, height: nodeH },

      // Backend Microservices
      { id: 'rev_svc', label: 'Revenue Sharing Engine', icon: 'payment', description: 'Tự động phân phối lợi nhuận bằng Smart Contracts.', layer: LayerType.BACKEND, x: startX, y: 50 + spacingY * 2, width: nodeW, height: nodeH },
      { id: 'data_hub', label: 'Data Sharing Hub', icon: 'ingest', description: 'Nơi trao đổi insight giữa Brand & Creator.', layer: LayerType.BACKEND, x: startX + spacingX, y: 50 + spacingY * 2, width: nodeW, height: nodeH },
      { id: 'gov_svc', label: 'Governance Service', icon: 'auth', description: 'Xử lý các đề xuất và kết quả bình chọn.', layer: LayerType.BACKEND, x: startX + spacingX * 2, y: 50 + spacingY * 2, width: nodeW, height: nodeH },

      // AI Layer
      { id: 'cross_reco', label: 'Hybrid AI Recommender', icon: 'recommend', description: 'Gợi ý sản phẩm chéo từ nhiều nguồn cung ứng.', layer: LayerType.AI, x: startX + spacingX * 0.5, y: 50 + spacingY * 3, width: nodeW, height: nodeH, subItems: ['Cross-Domain ML'] },

      // Data
      { id: 'shared_lake', label: 'Unified Data Lake', icon: 'storage', description: 'Hồ dữ liệu tập trung cho toàn hệ sinh thái.', layer: LayerType.DATA, x: startX + spacingX * 0.5, y: 50 + spacingY * 4, width: nodeW, height: nodeH },

      // Infra
      { id: 'k8s_cluster', label: 'Hybrid K8s Cluster', icon: 'container', description: 'Cụm Kubernetes chạy trên AWS & On-Premise.', layer: LayerType.INFRA, x: startX + spacingX * 0.5, y: 50 + spacingY * 5, width: nodeW, height: nodeH },
    ],
    edges: [
      { id: 'e1', from: 'hybrid_web', to: 'k8s_ingress' },
      { id: 'e2', from: 'gov_portal', to: 'k8s_ingress' },
      { id: 'e3', from: 'k8s_ingress', to: 'rev_svc' },
      { id: 'e4', from: 'k8s_ingress', to: 'data_hub' },
      { id: 'e5', from: 'rev_svc', to: 'shared_lake' },
      { id: 'e6', from: 'data_hub', to: 'cross_reco' },
      { id: 'e7', from: 'cross_reco', to: 'shared_lake' },
      { id: 'e8', from: 'shared_lake', to: 'k8s_cluster' }
    ]
  };
};
