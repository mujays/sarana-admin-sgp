import axiosConfig from "@/configs/axios";
import { LoginResponseDto } from "@/types/auth.type";
import { ResponseMockupDto } from "@/types/mockup.type";
import { UserType } from "../user/types";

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
};

export default AuthService;
