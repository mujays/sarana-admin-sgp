import { AddOnsType } from "../addons/type.";
import { ProgramType } from "../program/types";
import { UserType } from "../user/types";

export type TransactionType = {
  id: number;
  program_id: number;
  member_id: number;
  transaction_sid: string;
  transaction_id_ipaymu: string;
  status: string;
  buyer_payment: number;
  transaction_fee: number;
  net_payment: number;
  bukti_transfer: null | string;
  payment_at: Date;
  payment_method: string;
  created_at: Date;
  updated_at: Date;
  program?: ProgramType;
  addons?: AddOnsType;
  member?: UserType;
};

export type WithdrawType = {
  id: number;
  internal_id: number;
  jumlah: number;
  biaya_penarikan: number;
  by: string;
  status: string;
  di_transfer_oleh: null | string;
  transfer_at: null | string;
  created_at: Date;
  updated_at: Date;
};

export type ClientType = {
  id: number;
  nama: string;
  saldo: number;
  saldo_yang_bisa_ditarik: number;
  alamat: string;
  no_telp_pic: string;
  pic: string;
  norek: string;
  bank: string;
  created_at: Date;
  updated_at: Date;
};

export type AppsType = {
  id: number;
  app_id: number;
  fee_per_transaction: number;
  fee_per_withdrawal: number;
  type: string;
  created_at: Date;
  updated_at: Date;
};

export type RequestParamsGetTransactionDto = {
  page: number;
  page_size: number;
  with?: string;
  from?: string;
  to?: string;
  status?: string;
  trans?: string;
};
export type RequestParamsGetTransactionDetailDto = {
  with?: string;
  count?: string;
};
export type RequestBodyWithdrawDto = {
  by: string;
  jumlah: number;
};
