
import { Product, Bundle } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Zenith Wireless Pro',
    price: 349,
    // Fix: Added missing properties to match Product interface
    platform: 'Internal',
    currency: 'USD',
    reviews: 150,
    stock: 25,
    url: '#',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800',
    rating: 4.9,
    content: {
      vi: {
        story: "Zenith không chỉ là tai nghe, đó là một không gian tĩnh lặng giữa phố thị ồn ào. Được thiết kế cho những tâm hồn khao khát sự hoàn hảo trong âm thanh.",
        description: "Tai nghe chống ồn chủ động đỉnh cao với thời lượng pin 40 giờ.",
        specs: { "Màng loa": "40mm Beryllium", "Bluetooth": "5.3", "Pin": "40h", "Trọng lượng": "250g" }
      },
      en: {
        story: "Zenith isn't just a pair of headphones; it's a sanctuary in a noisy world. Crafted for souls who crave acoustic perfection.",
        description: "Top-tier ANC headphones with a 40-hour battery life.",
        specs: { "Drivers": "40mm Beryllium", "Bluetooth": "5.3", "Battery": "40h", "Weight": "250g" }
      }
    }
  },
  {
    id: 'p2',
    name: 'Lumos Desk Arc',
    price: 120,
    // Fix: Added missing properties to match Product interface
    platform: 'Internal',
    currency: 'USD',
    reviews: 85,
    stock: 10,
    url: '#',
    image: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=800',
    rating: 4.7,
    content: {
      vi: {
        story: "Ánh sáng của Lumos mô phỏng nhịp điệu sinh học của mặt trời, giúp bạn duy trì sự tập trung tối đa mà không gây mỏi mắt.",
        description: "Đèn bàn thông minh hỗ trợ nhịp sinh học.",
        specs: { "Độ sáng": "1200 Lumens", "Nhiệt độ màu": "2700K - 6500K", "Cảm biến": "Ánh sáng môi trường" }
      },
      en: {
        story: "Lumos mimics the sun's natural circadian rhythm, keeping you focused without eye strain.",
        description: "Smart desk lamp with circadian support.",
        specs: { "Brightness": "1200 Lumens", "Color Temp": "2700K - 6500K", "Sensors": "Ambient Light" }
      }
    }
  }
];

export const MOCK_BUNDLES: Bundle[] = [
  {
    id: 'b1',
    type: 'functional',
    name: { vi: "Bộ 'Làm Việc Hiệu Quả'", en: "Work from Home Pack" },
    description: { vi: "Sự kết hợp hoàn hảo giúp tối ưu hóa không gian làm việc của bạn.", en: "The ultimate combo to optimize your workspace." },
    products: [MOCK_PRODUCTS[0], MOCK_PRODUCTS[1]],
    discount: 15
  },
  {
    id: 'b2',
    type: 'style',
    name: { vi: "Bộ 'Phong Cách Tối Giản'", en: "Minimalist Studio Kit" },
    description: { vi: "Dành cho những người yêu thích sự tinh tế và gọn gàng.", en: "For those who value elegance and organization." },
    products: [MOCK_PRODUCTS[1]],
    discount: 10
  }
];
