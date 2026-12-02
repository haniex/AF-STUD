// Общие типы данных сайта. Редактируйте каталог услуг в services.ts,
// портфолио в portfolio.ts, а общие настройки — в siteConfig.ts.

export type PriceModel = 'fixed' | 'from' | 'custom' | 'monthly-from';

export interface CalcOption {
  id: string;
  label: string;
  multiplier: number;
}

export interface CalcFactor {
  id: string;
  label: string;
  options: CalcOption[];
}

export type CategoryId =
  | 'automation'
  | 'web-development'
  | 'web-apps'
  | 'website-redesign'
  | 'integrations'
  | 'support';

export interface Category {
  id: CategoryId;
  label: string;
  englishLabel: string;
  description: string;
}

export interface Service {
  slug: string;
  category: CategoryId;
  title: string;
  shortResult: string;
  forWhom: string;
  tasks: string[];
  included: string[];
  excluded: string[];
  result: string;
  priceModel: PriceModel;
  price: number | null;
  priceNote?: string;
  priceDependsOn: string[];
  timeline?: string;
  calcFactors?: CalcFactor[];
}

export type PortfolioCategory =
  | 'sites'
  | 'web-apps'
  | 'automation'
  | 'integrations'
  | 'redesign'
  | 'other';

export interface PortfolioProject {
  slug: string;
  title: string;
  type: string;
  category: PortfolioCategory;
  isDemo: boolean;
  task: string;
  implemented: string[];
  tech: string[];
  link?: string;
  mock: 'site' | 'dashboard' | 'automation' | 'chat' | 'docs';
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface AutomationDemo {
  id: string;
  title: string;
  input: string;
  processing: string;
  output: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
