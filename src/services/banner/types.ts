export type BannerType = {
  id: number;
  pages: string;
  url: string;
  is_publish: boolean;
  published_at: Date;
  created_at: Date;
  updated_at: Date;
};

export type RequestParamsBannerDto = {
  page: number;
  page_size: number;
  search?: string;
  publish?: number | null;
};

export type RequestBodyBannerDto = {
  url: string;
  pages: string;
};
