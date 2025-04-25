import axiosConfigFinance from "@/configs/axios.keuangan";
import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
} from "@/types/mockup.type";
import {
  AppsType,
  ClientType,
  RequestBodyWithdrawDto,
  RequestParamsGetTransactionDetailDto,
  RequestParamsGetTransactionDto,
  TransactionType,
  WithdrawType,
} from "./types";
import { AxiosRequestConfig } from "axios";

const TransactionService = {
  getAll: async (params: RequestParamsGetTransactionDto) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<TransactionType[]>
    >(`/transaction`, {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetTransactionDetailDto) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<TransactionType[]>
    >(`/transaction/${id}`, {
      params,
    });
    return response.data;
  },
  updateStatus: async (id: number, payload: { status: string }) => {
    const response = await axiosConfigFinance.patch<
      ResponseMockupPaginateDto<TransactionType[]>
    >(`/transaction/${id}`, payload);
    return response.data;
  },
  getCountNetPayment: async ({ trans }: { trans: string }) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<{ total: number }>
    >(`/transaction`, {
      params: {
        status: "berhasil",
        sum_only: true,
        sum: "net_payment",
        trans,
      },
    });
    return response.data;
  },
  getCountTransaction: async (type: "Lengkap" | "Tematik") => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<{ total: number }>
    >(`/transaction`, {
      params: {
        status: "berhasil",
        total_only: true,
        type_program: type,
      },
    });
    return response.data;
  },
  getCountAddOns: async () => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<{ total: number }>
    >(`/transaction`, {
      params: {
        status: "berhasil",
        total_only: true,
        trans: "addOns",
      },
    });
    return response.data;
  },
  getChartPayment: async ({ trans }: { trans: string }) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<{ month: string[]; value: number[] }>
    >(`/transaction`, {
      params: {
        status: "berhasil",
        sum: "net_payment",
        chart_sum: true,
        year: new Date().getFullYear(),
        trans,
      },
    });
    return response.data;
  },
  getChartCountTransaction: async ({ trans }: { trans: string }) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<{ month: string[]; value: number[] }>
    >(`/transaction`, {
      params: {
        status: "berhasil",
        sum: "net_payment",
        chart_count: true,
        year: new Date().getFullYear(),
        trans,
      },
    });
    return response.data;
  },
  getWithdrawl: async (params: RequestParamsGetTransactionDto) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupPaginateDto<WithdrawType[]>
    >(`/withdraw`, {
      params,
    });
    return response.data;
  },
  addWithdrawl: async (payload: RequestBodyWithdrawDto) => {
    const response = await axiosConfigFinance.post<
      ResponseMockupDto<WithdrawType>
    >(`/withdraw`, payload);
    return response.data;
  },
  getProfile: async (config?: AxiosRequestConfig) => {
    const response = await axiosConfigFinance.get<
      ResponseMockupDto<ClientType>
    >(`/client`, config);
    return response.data;
  },
  updateProfile: async (payload: any) => {
    const response = await axiosConfigFinance.put<
      ResponseMockupDto<ClientType>
    >(`/client`, payload);
    return response.data;
  },
  deleteWithdrawl: async (id: number) => {
    const response = await axiosConfigFinance.delete<
      ResponseMockupDto<WithdrawType>
    >(`/withdraw/${id}`);
    return response.data;
  },
  getApps: async () => {
    const response = await axiosConfigFinance.get<ResponseMockupDto<AppsType>>(
      `/apps`
    );
    return response.data;
  },
  updateApps: async (payload: any) => {
    const response = await axiosConfigFinance.put<ResponseMockupDto<AppsType>>(
      `/apps`,
      payload
    );
    return response.data;
  },
};

export default TransactionService;
