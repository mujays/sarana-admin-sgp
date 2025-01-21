export type ArticleType = {
  id: number;
  title: string;
  url: string;
  body: string;
  slug: string;
  is_publish: boolean;
  authors: string;
  views: number;
  published_at: Date;
  created_at: Date;
  updated_at: Date;
  meta?: { name: string; value: string; id: number }[];
};

export type RequestParamsArticleDto = {
  page?: number;
  page_size?: number;
  search?: string;
  publish?: number | null;
  order?: string;
  by?: string;
  chart?: boolean;
  year?: number;
};

export type RequestParamsArticleDetailDto = {
  with?: string;
};

export type RequestBodyArticleDto = {
  title: string;
  body: string;
  url: string;
  meta: {
    name: string;
    value: string;
  }[];
};
