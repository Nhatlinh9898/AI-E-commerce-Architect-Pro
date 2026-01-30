
import { CreativeProduct } from '../types';

export const fetchCreativeProducts = async (): Promise<CreativeProduct[]> => {
  return [
    {
      id: 'cr-1',
      platform: 'CreativeHub',
      category: 'music',
      creator: 'Aria Luna',
      name: 'Ethereal Whispers EP',
      price: 29,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=800',
      rating: 4.9,
      reviews: 450,
      stock: 9999,
      url: '#',
      previewUrl: 'audio-preview-1.mp3',
      tags: ['Electronic', 'Ambient', 'High-Fidelity'],
      licenses: [
        { type: 'personal', price: 29, description: { vi: 'Sử dụng cho mục đích cá nhân.', en: 'For personal use only.' } },
        { type: 'commercial', price: 149, description: { vi: 'Sử dụng cho video, stream, quảng cáo.', en: 'For videos, streams, and ads.' } }
      ],
      content: {
        vi: { story: 'Một hành trình âm thanh xuyên qua những giấc mơ.', description: 'Bản thu âm chất lượng cao 24-bit.', specs: { 'Format': 'WAV/MP3', 'BPM': '110', 'Key': 'C Minor' } },
        en: { story: 'A sonic journey through dreams.', description: 'High-quality 24-bit recording.', specs: { 'Format': 'WAV/MP3', 'BPM': '110', 'Key': 'C Minor' } }
      }
    },
    {
      id: 'cr-2',
      platform: 'CreativeHub',
      category: 'model3d',
      creator: 'Zeno 3D',
      name: 'Cyber Sentinel Unit',
      price: 85,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800',
      rating: 5.0,
      reviews: 120,
      stock: 50,
      url: '#',
      previewUrl: 'model-preview.glb',
      tags: ['Sci-Fi', 'Character', 'Game-Ready'],
      licenses: [
        { type: 'personal', price: 85, description: { vi: 'Dành cho dự án cá nhân.', en: 'For indie/personal projects.' } },
        { type: 'commercial', price: 450, description: { vi: 'Dành cho Game Studio.', en: 'For Game Studios/AA Projects.' } }
      ],
      content: {
        vi: { story: 'Chiến binh tương lai với độ chi tiết cực cao.', description: 'Tối ưu hóa cho Unreal Engine 5.', specs: { 'Polygons': '45k', 'PBR': 'Yes', 'Rigged': 'Yes' } },
        en: { story: 'Future warrior with ultra-high detail.', description: 'Optimized for UE5.', specs: { 'Polygons': '45k', 'PBR': 'Yes', 'Rigged': 'Yes' } }
      }
    },
    {
      id: 'cr-3',
      platform: 'CreativeHub',
      category: 'architecture',
      creator: 'Neo Form Studio',
      name: 'Minimalist Glass Villa',
      price: 250,
      currency: 'USD',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800',
      rating: 4.8,
      reviews: 35,
      stock: 10,
      url: '#',
      previewUrl: 'blueprints.pdf',
      tags: ['Architecture', 'Modern', 'CAD'],
      licenses: [
        { type: 'personal', price: 250, description: { vi: 'Bản vẽ tham khảo kiến trúc.', en: 'Architectural reference.' } },
        { type: 'commercial', price: 2500, description: { vi: 'Bản quyền xây dựng.', en: 'Right to build license.' } }
      ],
      content: {
        vi: { story: 'Tầm nhìn về một không gian sống giao hòa với thiên nhiên.', description: 'Bao gồm file CAD, 3D Render và bản vẽ kỹ thuật.', specs: { 'Area': '450m2', 'Files': 'DWG/PDF', 'Style': 'Modernism' } },
        en: { story: 'A vision of a living space harmonized with nature.', description: 'Includes CAD, 3D Renders, and Tech Drawings.', specs: { 'Area': '450m2', 'Files': 'DWG/PDF', 'Style': 'Modernism' } }
      }
    }
  ];
};
