import { UserType } from "../user/types";

export type CouponType = {
  id: number;
  nama: string;
  deskripsi: string;
  is_for_first: boolean;
  max_use: number;
  is_only_one: boolean;
  tipe: string;
  nominal: number;
  status: string;
  is_public: boolean;
  created_at: Date;
  updated_at: Date;
};
export type CouponListType = {
  id: number;
  nama: string;
  kupon_id: number;
  member_id: number;
  code: string;
  transactionable_type: string;
  transactionable_id: string;
  expired_at: string;
  used_at: string;
  member?: UserType;
  created_at: Date;
  updated_at: Date;
};

export type RequestParamsGetCouponsDto = {
  with?: string;
  kupon?: number;
  page: number;
  page_size: number;
};

export type RequestBodyCouponsDto = {
  nama: string;
  deskripsi: string;
  max_use: string;
  tipe: string;
  nominal: number;
  status: string;
  is_only_one: boolean;
  is_for_first: boolean;
};
