import axiosConfig from "@/configs/axios";
import { PermissionType, RequestParamsGetPermissionsDto } from "./types";
import { ResponseMockupPaginateDto, TotalOnly } from "@/types/mockup.type";

const PermissionService = {
  getAll: async (params: RequestParamsGetPermissionsDto) => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<PermissionType[]>>("/permission", {
      params,
    });
    return response.data;
  },
  getTotal: async () => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<TotalOnly>>("/user", {
      params: {
        total_only: true,
      },
    });
    return response.data;
  },
};

export default PermissionService;
