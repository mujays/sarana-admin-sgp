import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { MateriType, ModuleType, RequestBodyMateriDto, RequestBodyModuleDto, RequestParamsGetMateriDto, RequestParamsGetModuleDetailDto, RequestParamsGetModuleDto } from "./types";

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
  getMateri: async (params: RequestParamsGetMateriDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<MateriType[]>>(`/materi`, {
      params,
    });
    return response.data;
  },
  getOneMateri: async (id: number) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<MateriType>>(`/materi/${id}`);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyModuleDto) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<ModuleType>>(`/module/${id}`, payload);
    return response.data;
  },
  updateOne: async (id: number, payload: any) => {
    const response = await axiosConfigProgram.patch<ResponseMockupDto<ModuleType>>(`/module/${id}`, payload);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<ModuleType>>(`/module/${id}`);
    return response.data;
  },
  deleteMateri: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<MateriType>>(`/materi/${id}`);
    return response.data;
  },
  add: async (payload: RequestBodyModuleDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<ModuleType>>("/module", payload);
    return response.data;
  },
  addMateri: async (payload: RequestBodyMateriDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<MateriType>>("/materi", payload);
    return response.data;
  },
  editMateri: async (id: number, payload: RequestBodyMateriDto) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<MateriType>>(`/materi/${id}`, payload);
    return response.data;
  },
};

export default ModuleService;
