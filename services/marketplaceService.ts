
import { Product, MarketplacePlatform } from '../types';

// Mô phỏng chuẩn hóa dữ liệu từ API các sàn
export const fetchMarketplaceProducts = async (query: string): Promise<Product[]> => {
  // Trong thực tế, đây sẽ là các endpoint gọi tới Shopee Open Platform, Amazon SP-API, v.v.
  const platforms: MarketplacePlatform[] = ['Shopee', 'Lazada', 'Amazon', 'Rakuten'];
  
  return [
    {
      id: 'sh-101',
      platform: 'Shopee',
      name: 'Mechanical Keyboard RGB v3',
      price: 1250000,
      currency: 'VND',
      image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800',
      rating: 4.8,
      reviews: 1240,
      stock: 45,
      url: 'https://shopee.vn/product/123',
      content: {
        vi: {
          story: "Cảm giác gõ phím cơ học đỉnh cao từ gian hàng chính hãng Shopee Mall.",
          description: "Switch Blue/Brown, đèn nền 16.8 triệu màu.",
          specs: { "Kết nối": "USB-C", "Switch": "Cherry MX", "Led": "RGB" }
        },
        en: {
          story: "The ultimate typing experience from Shopee Mall official store.",
          description: "Blue/Brown switches, 16.8M colors.",
          specs: { "Connection": "USB-C", "Switch": "Cherry MX", "Led": "RGB" }
        }
      }
    },
    {
      id: 'amz-99',
      platform: 'Amazon',
      name: 'Echo Dot (5th Gen) Smart Speaker',
      price: 49.99,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=800',
      rating: 4.9,
      reviews: 45200,
      stock: 1200,
      url: 'https://amazon.com/dp/B09B8V1LZ3',
      content: {
        vi: {
          story: "Loa thông minh bán chạy nhất thế giới, nay đã có mặt trên hệ thống của chúng tôi qua Amazon Global.",
          description: "Tích hợp Alexa, âm thanh sâu và sống động.",
          specs: { "Driver": "1.73 inch", "WiFi": "Dual-band", "Size": "100x100x89mm" }
        },
        en: {
          story: "World's best selling smart speaker, now available via Amazon Global integration.",
          description: "With Alexa, deep and vibrant sound.",
          specs: { "Driver": "1.73 inch", "WiFi": "Dual-band", "Dimensions": "100x100x89mm" }
        }
      }
    },
    {
      id: 'laz-55',
      platform: 'Lazada',
      name: 'Portable Espresso Machine',
      price: 850000,
      currency: 'VND',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800',
      rating: 4.6,
      reviews: 890,
      stock: 12,
      url: 'https://lazada.vn/p/espresso-1',
      content: {
        vi: {
          story: "Thưởng thức cà phê chuẩn vị mọi lúc mọi nơi. Sản phẩm được LazMall đảm bảo.",
          description: "Áp suất 15 bar, tương thích viên nén Nespresso.",
          specs: { "Áp suất": "15 Bar", "Dung tích": "80ml", "Trọng lượng": "500g" }
        },
        en: {
          story: "Enjoy authentic coffee anywhere. Guaranteed by LazMall.",
          description: "15 bar pressure, Nespresso capsule compatible.",
          specs: { "Pressure": "15 Bar", "Capacity": "80ml", "Weight": "500g" }
        }
      }
    }
  ];
};
