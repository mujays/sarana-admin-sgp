import { AppsType, ClientType, RequestBodyWithdrawDto, RequestParamsGetTransactionDetailDto, RequestParamsGetTransactionDto, TransactionType, WithdrawType } from "./types";
import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigFinance from "@/configs/axios.keuangan";

const TransactionService = {
  getAll: async (params: RequestParamsGetTransactionDto) => {
    const response = await axiosConfigFinance.get<ResponseMockupPaginateDto<TransactionType[]>>(`/transaction`, {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetTransactionDetailDto) => {
    const response = await axiosConfigFinance.get<ResponseMockupPaginateDto<TransactionType[]>>(`/transaction/${id}`, {
      params,
    });
    return response.data;
  },
  getWithdrawl: async (params: RequestParamsGetTransactionDto) => {
    const response = await axiosConfigFinance.get<ResponseMockupPaginateDto<WithdrawType[]>>(`/withdraw`, {
      params,
    });
    return response.data;
  },
  addWithdrawl: async (payload: RequestBodyWithdrawDto) => {
    const response = await axiosConfigFinance.post<ResponseMockupDto<WithdrawType>>(`/withdraw`, payload);
    return response.data;
  },
  getProfile: async () => {
    const response = await axiosConfigFinance.get<ResponseMockupDto<ClientType>>(`/client`);
    return response.data;
  },
  updateProfile: async (payload: any) => {
    const response = await axiosConfigFinance.put<ResponseMockupDto<ClientType>>(`/client`, payload);
    return response.data;
  },
  deleteWithdrawl: async (id: number) => {
    const response = await axiosConfigFinance.delete<ResponseMockupDto<WithdrawType>>(`/withdraw/${id}`);
    return response.data;
  },
  getApps: async () => {
    const response = await axiosConfigFinance.get<ResponseMockupDto<AppsType>>(`/apps`);
    return response.data;
  },
  updateApps: async (payload: any) => {
    const response = await axiosConfigFinance.put<ResponseMockupDto<AppsType>>(`/apps`, payload);
    return response.data;
  },
};

export default TransactionService;
