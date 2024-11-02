import axiosConfig from "@/configs/axios";
import { LoginResponseDto } from "@/types/auth.type";
import { ResponseMockupDto } from "@/types/mockup.type";
import { UserType } from "../user/types";
import axiosConfigProgram from "@/configs/axios.program";
import axiosConfigFinance from "@/configs/axios.keuangan";
import axiosConfigCrm from "@/configs/axios.crm";

const AuthService = {
  me: async (params: { with?: string }) => {
    const response = await axiosConfig.get<ResponseMockupDto<UserType>>("/auth", {
      params,
    });
    return response.data;
  },
  login: async (payload: any) => {
    const response = await axiosConfig.post<ResponseMockupDto<LoginResponseDto>>("/login", payload);
    return response.data;
  },
  loginProgram: async (payload: any) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<LoginResponseDto>>("/login", payload);
    return response.data;
  },
  loginFinance: async (payload: any) => {
    const response = await axiosConfigFinance.post<ResponseMockupDto<LoginResponseDto>>("/login", payload);
    return response.data;
  },
  loginCRM: async (payload: any) => {
    const response = await axiosConfigCrm.post<ResponseMockupDto<LoginResponseDto>>("/login", payload);
    return response.data;
  },
};

export default AuthService;
