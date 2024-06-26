import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { ModuleType, RequestBodyModuleDto, RequestParamsGetModuleDetailDto, RequestParamsGetModuleDto } from "./types";

const ModuleService = {
  getAll: async (params: RequestParamsGetModuleDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<ModuleType[]>>("/module", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetModuleDetailDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<ModuleType>>(`/module/${id}`, {
      params,
    });
    return response.data;
  },
  add: async (payload: RequestBodyModuleDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<ModuleType>>("/module", payload);
    return response.data;
  },
};

export default ModuleService;
