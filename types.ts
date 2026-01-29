
export type ColorTheme = 'white' | 'black' | 'roseGold';

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  summary: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export interface ThemeConfig {
  id: ColorTheme;
  label: string;
  colorwayDescription: string;
  bgClass: string;
  gradientClass: string;
  textClass: string;
  accentColor: string;
  products: Product[];
}
