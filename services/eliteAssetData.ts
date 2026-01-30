
import { HighValueAsset } from '../types';

export const fetchEliteAssets = async (): Promise<HighValueAsset[]> => {
  return [
    {
      id: 'hva-1',
      platform: 'EliteAsset',
      name: 'The Nebula Horizon (2024)',
      assetCategory: 'fine_art',
      price: 150000,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800',
      rating: 5.0,
      reviews: 1,
      stock: 1,
      url: '#',
      expertValuation: 185000,
      isAuction: true,
      auctionData: {
        currentBid: 162000,
        endTime: new Date(Date.now() + 86400000).toISOString(),
        totalBids: 12,
        minIncrement: 5000,
        bids: [],
        requiredDepositRatio: 0.1
      },
      certificate: {
        contractAddress: '0x123...abc',
        tokenId: '7721',
        blockchain: 'Ethereum',
        mintDate: '2024-01-15',
        ownerAddress: '0xElite...Genesis',
        verificationHash: 'h72b...99x'
      },
      content: {
        vi: { story: 'Một tác phẩm nghệ thuật kỹ thuật số thể hiện sự giao thoa giữa hư không và thực tại.', description: 'Bản gốc độc bản được xác thực NFT.', specs: { 'Media': 'Digital Canvas', 'Artist': 'Lumiere AI', 'Year': '2024' } },
        en: { story: 'A digital masterpiece exploring the intersection of void and reality.', description: 'Unique original NFT-authenticated.', specs: { 'Media': 'Digital Canvas', 'Artist': 'Lumiere AI', 'Year': '2024' } }
      }
    },
    {
      id: 'hva-2',
      platform: 'EliteAsset',
      name: '1967 Porsche 911 Restomod',
      assetCategory: 'luxury_vehicle',
      price: 320000,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
      rating: 4.9,
      reviews: 0,
      stock: 1,
      url: '#',
      expertValuation: 350000,
      isAuction: false,
      certificate: {
        contractAddress: '0xCar...v1',
        tokenId: '911',
        blockchain: 'Polygon',
        mintDate: '2023-11-20',
        ownerAddress: '0xPorsche...Club',
        verificationHash: 'v8s...22z'
      },
      content: {
        vi: { story: 'Huyền thoại phục dựng với công nghệ hiện đại, giữ nguyên linh hồn cổ điển.', description: 'Chứng chỉ phục chế chính hãng kèm NFT lịch sử bảo dưỡng.', specs: { 'Engine': '3.8L Flat-Six', 'Power': '400hp', 'Mileage': '500 miles' } },
        en: { story: 'Restored legend with modern tech, preserving the classic soul.', description: 'Original restoration certificate with NFT maintenance logs.', specs: { 'Engine': '3.8L Flat-Six', 'Power': '400hp', 'Mileage': '500 miles' } }
      }
    },
    {
      id: 'hva-3',
      platform: 'EliteAsset',
      name: 'Skyline Penthouse (Azure)',
      assetCategory: 'real_estate',
      price: 2450000,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800',
      rating: 5.0,
      reviews: 0,
      stock: 1,
      url: '#',
      expertValuation: 2700000,
      isAuction: true,
      auctionData: {
        currentBid: 2500000,
        endTime: new Date(Date.now() + 172800000).toISOString(),
        totalBids: 4,
        minIncrement: 50000,
        bids: [],
        requiredDepositRatio: 0.1
      },
      certificate: {
        contractAddress: '0xProp...77',
        tokenId: 'SKY-AZURE',
        blockchain: 'Ethereum',
        mintDate: '2024-03-01',
        ownerAddress: '0xDev...Luxury',
        verificationHash: 'r22k...88a'
      },
      content: {
        vi: { story: 'Căn hộ áp mái với tầm nhìn 360 độ toàn cảnh thành phố tương lai.', description: 'Hợp đồng thông minh Escrow đảm bảo giao dịch an toàn.', specs: { 'Area': '450sqm', 'Floor': '88', 'Status': 'Off-plan' } },
        en: { story: 'Penthouse with 360-degree panoramic views of the future city.', description: 'Escrow smart contract for secure transaction.', specs: { 'Area': '450sqm', 'Floor': '88', 'Status': 'Off-plan' } }
      }
    }
  ];
};
