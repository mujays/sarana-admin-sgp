import { ModuleType } from "../module/types";

export type AddOnsType = {
  id: number;
  program_id: number;
  nama: string;
  harga: number;
  koin: number;
  status: string;
  is_publish: boolean;
  module: ModuleType[];
  created_at: Date;
  updated_at: Date;
};
export type RequestParamsGetAddOnsDto = {
  program: number;
  with?: string;
  page: number;
  page_size: number;
};

export type RequestBodyAddOnsDto = {
  program_id: number;
  nama: string;
  harga: string;
  module: number[];
};
