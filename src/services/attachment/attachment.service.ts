import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { AssignmentType, AttachmentType, RequestBodyAttachmentDto, RequestParamsGetAttachmentDetailDto, RequestParamsGetAttachmentDto } from "./types";

const AttachmentService = {
  getAll: async (params: RequestParamsGetAttachmentDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<AttachmentType[]>>("/tugas", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetAttachmentDetailDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<AttachmentType>>(`/tugas/${id}`, {
      params,
    });
    return response.data;
  },
  getAssignment: async (params: { with?: string; tugas: number }) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<AssignmentType[]>>(`/tugas-member`, {
      params,
    });
    return response.data;
  },
  getAssignmentOne: async (id: number, params: { with?: string }) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<AssignmentType>>(`/tugas-member/${id}`, {
      params,
    });
    return response.data;
  },
  add: async (payload: RequestBodyAttachmentDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<AttachmentType>>("/tugas", payload);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyAttachmentDto) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<AttachmentType>>(`/tugas/${id}`, payload);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<AttachmentType>>(`/tugas/${id}`);
    return response.data;
  },
};

export default AttachmentService;
