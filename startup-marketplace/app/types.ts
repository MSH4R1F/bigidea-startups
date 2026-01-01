export interface AcquireStartup {
  route: string;
  full_url: string;
  type: string;
  description: string;
  ttm_revenue: string;
  ttm_profit: string;
  asking_price: string;
  business_type: string;
  country: string;
  headline: string;
  full_description?: string;
  profit_multiple?: string;
  revenue_multiple?: string;
  last_month_revenue?: string;
  last_month_profit?: string;
  reason_for_selling?: string;
  date_founded?: string;
  team_size?: string;
  business_model?: string;
  tech_stack?: string;
  competitors?: string[];
  growth_opportunities?: string[];
  key_assets?: string[];
  financing?: string;
}

export interface TrustMRRStartup {
  route: string;
  full_url: string;
  name: string;
  category: string;
  description: string;
  revenue_30d: string;
  revenue_growth: string;
  asking_price: string;
  multiple: string;
  views: string;
  offers: string;
  logo_url?: string;
  for_sale: boolean;
  website_url?: string;
  full_description?: string;
  buyers_viewed?: string;
  total_revenue?: string;
  revenue_rank?: string;
  mrr_estimated?: string;
  mrr_note?: string;
  founder_name?: string;
  founder_handle?: string;
  founded_date?: string;
  country?: string;
  country_code?: string;
}

export interface AcquireData {
  scraped_at: string;
  source: string;
  total_startups: number;
  startups: AcquireStartup[];
}

export interface TrustMRRData {
  scraped_at: string;
  source: string;
  total_startups: number;
  startups: TrustMRRStartup[];
}

export interface CombinedStartup {
  id: string;
  source: 'acquire' | 'trustmrr';
  name: string;
  category: string;
  description: string;
  revenue: string;
  profit?: string;
  asking_price: string;
  multiple: string;
  country?: string;
  url: string;
  data: AcquireStartup | TrustMRRStartup;
}


