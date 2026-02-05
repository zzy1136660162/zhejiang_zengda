
export type Language = 'zh' | 'en';

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  gallery?: string[];
  description: string;
  fullContent?: string;
  specs: string[];
}

export interface CaseItem {
  id: string;
  title: string;
  image: string;
  summary: string;
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
  type: 'company' | 'industry';
  content?: string;
}

export enum NavigationTab {
  HOME = 'home',
  PRODUCTS = 'products',
  PRODUCT_DETAIL = 'product_detail',
  NEWS = 'news',
  NEWS_DETAIL = 'news_detail',
  CASES = 'cases',
  CASE_DETAIL = 'case_detail',
  ABOUT = 'about',
  QUALITY = 'quality',
  CONTACT = 'contact'
}
