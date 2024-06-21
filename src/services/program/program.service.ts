import { ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { ProgramType, RequestParamsGetProgramDto } from "./types";

const ProgramService = {
  getAll: async (params: RequestParamsGetProgramDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<ProgramType[]>>("/program", {
      params,
    });
    return response.data;
  },
};

export default ProgramService;
