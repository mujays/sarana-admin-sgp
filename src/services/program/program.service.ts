import { ResponseMockupDto, ResponseMockupPaginateDto, TotalOnly } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { AbsenceType, ProgramType, RequestBodyProgramDto, RequestParamsGetProgramDetailDto, RequestParamsGetProgramDto } from "./types";

const ProgramService = {
  getAll: async (params: RequestParamsGetProgramDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<ProgramType[]>>("/program", {
      params,
    });
    return response.data;
  },
  getTotal: async (params: any) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<TotalOnly>>("/program", {
      params: {
        total_only: true,
        ...params,
      },
    });
    return response.data;
  },
  getChart: async (params: any) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<{ month: string[]; value: number[] }>>("/program", {
      params: {
        chart: true,
        year: new Date().getFullYear(),
        ...params,
      },
    });
    return response.data;
  },
  getAbsence: async (params: any) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<AbsenceType[]>>(`/absen`, {
      params,
    });
    return response.data;
  },
  getStatus: async () => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<string[]>>("/enum/program/status");
    return response.data;
  },
  add: async (payload: RequestBodyProgramDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<ProgramType>>("/program", payload);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyProgramDto) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<ProgramType>>(`/program/${id}`, payload);
    return response.data;
  },
  updateAny: async (id: number, payload: any) => {
    const response = await axiosConfigProgram.patch<ResponseMockupDto<ProgramType>>(`/program/${id}`, payload);
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetProgramDetailDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<ProgramType>>(`/program/${id}`, {
      params,
    });
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<ProgramType>>(`/program/${id}`);
    return response.data;
  },
  togglePublish: async (
    id: number,
    payload: {
      is_publish: boolean;
    }
  ) => {
    const response = await axiosConfigProgram.patch<ResponseMockupDto<ProgramType>>(`/program/${id}`, payload);
    return response.data;
  },
};

export default ProgramService;
