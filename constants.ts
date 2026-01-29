
import { ThemeConfig } from './types';

export const THEMES: ThemeConfig[] = [
  {
    id: 'white',
    label: 'Titanium',
    colorwayDescription: 'Pure strength. Pure lightness. The essence of the new titanium finish reflected in silver and white tones.',
    bgClass: 'bg-[#F5F5F7]',
    gradientClass: 'from-white via-[#E8E8ED] to-[#D2D2D7]',
    textClass: 'text-[#1D1D1F]',
    accentColor: '#8E8E93',
    products: [
      {
        id: 'w1',
        name: 'iPhone 15 Pro',
        category: 'Pro Series',
        image: 'iphone-white',
        summary: 'A new era of design. Titanium edges meet the most advanced internal architecture ever.',
        specs: [
          { label: 'Body', value: 'Grade 5 Titanium' },
          { label: 'Engine', value: 'A17 Pro Ray Tracing' },
          { label: 'Optics', value: 'Photonic Engine' },
          { label: 'Port', value: 'USB-C 10Gb/s' }
        ]
      },
      {
        id: 'w2',
        name: 'MacBook Air',
        category: 'M3 Chip',
        image: 'macbook-white',
        summary: 'Thin as a whisper. Fast as a lightning strike. The ultimate portable workspace.',
        specs: [
          { label: 'Display', value: 'Liquid Retina' },
          { label: 'Efficiency', value: 'Silent Operation' },
          { label: 'Power', value: 'Up to 24GB Unified' },
          { label: 'Audio', value: 'Spatial Audio' }
        ]
      }
    ]
  },
  {
    id: 'black',
    label: 'Obsidian',
    colorwayDescription: 'Absorbing all light. The deepest black ever achieved on a device, crafted with precision and depth.',
    bgClass: 'bg-[#000000]',
    gradientClass: 'from-[#1c1c1e] via-[#000000] to-[#121212]',
    textClass: 'text-[#F5F5F7]',
    accentColor: '#424245',
    products: [
      {
        id: 'b1',
        name: 'iPhone 15 Pro',
        category: 'Pro Max',
        image: 'iphone-black',
        summary: 'The ultimate stealth. A masterpiece of engineering hidden in plain sight with a deep matte finish.',
        specs: [
          { label: 'Finish', value: 'Brush Titanium' },
          { label: 'Zoom', value: '120mm 5x Optical' },
          { label: 'Action', value: 'Customizable Button' },
          { label: 'Display', value: 'Always-On Retina' }
        ]
      },
      {
        id: 'b2',
        name: 'Ultra 2',
        category: 'Watch',
        image: 'watch-black',
        summary: 'Ruggedness defined. A black titanium case designed for the most extreme environments on Earth.',
        specs: [
          { label: 'Case', value: '49mm Titanium' },
          { label: 'Battery', value: '72hr Low Power' },
          { label: 'Brightness', value: '3000 nits' },
          { label: 'Siren', value: '86-decibel' }
        ]
      }
    ]
  },
  {
    id: 'roseGold',
    label: 'Blush',
    colorwayDescription: 'Soft. Sophisticated. A warm spectrum of pink and gold that defines the modern palette.',
    bgClass: 'bg-[#FBECEB]',
    gradientClass: 'from-[#FDF2F1] via-[#FBECEB] to-[#F2D1D0]',
    textClass: 'text-[#8B5E5E]',
    accentColor: '#E6B8AF',
    products: [
      {
        id: 'r1',
        name: 'iPhone 15',
        category: 'Standard',
        image: 'iphone-pink',
        summary: 'Color through and through. A durable, color-infused glass back that looks and feels like no other.',
        specs: [
          { label: 'Back', value: 'Infused Glass' },
          { label: 'Island', value: 'Dynamic Interaction' },
          { label: 'Safety', value: 'Crash Detection' },
          { label: 'Chip', value: 'A16 Bionic' }
        ]
      },
      {
        id: 'r2',
        name: 'iPad Air',
        category: 'iPadOS',
        image: 'ipad-pink',
        summary: 'Versatility in color. The power to create, learn, and play in a stunningly vibrant form.',
        specs: [
          { label: 'Touch', value: 'Touch ID' },
          { label: 'Pencil', value: 'Apple Pencil Pro' },
          { label: 'Speed', value: 'M2 Processing' },
          { label: 'Port', value: 'USB-C Charging' }
        ]
      }
    ]
  }
];
