import { ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { ModuleType, RequestParamsGetModuleDto } from "./types";

const ModuleService = {
  getAll: async (params: RequestParamsGetModuleDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<ModuleType[]>>("/module", {
      params,
    });
    return response.data;
  },
};

export default ModuleService;
