import axiosConfig from "@/configs/axios";
import { RequestBodyRoleDto, RequestParamsGetRoleDetailDto, RequestParamsGetRolesDto, RoleType } from "./types";
import { ResponseMockupDto, ResponseMockupPaginateDto, TotalOnly } from "@/types/mockup.type";

const RoleService = {
  getAll: async (params: RequestParamsGetRolesDto) => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<RoleType[]>>("/roles", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetRoleDetailDto) => {
    const response = await axiosConfig.get<ResponseMockupDto<RoleType>>(`/roles/${id}`, {
      params,
    });
    return response.data;
  },
  getTotal: async () => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<TotalOnly>>("/roles", {
      params: {
        total_only: true,
      },
    });
    return response.data;
  },
  create: async (payload: RequestBodyRoleDto) => {
    const response = await axiosConfig.post<ResponseMockupDto<RoleType>>(`/roles`, payload);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyRoleDto) => {
    const response = await axiosConfig.put<ResponseMockupDto<RoleType>>(`/roles/${id}`, payload);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfig.delete<ResponseMockupDto<RoleType>>(`/roles/${id}`);
    return response.data;
  },
};

export default RoleService;
