import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { AttachmentType, RequestParamsGetAttachmentDto } from "./types";

const AttachmentService = {
  getAll: async (params: RequestParamsGetAttachmentDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<AttachmentType[]>>("/tugas", {
      params,
    });
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<AttachmentType>>(`/tugas/${id}`);
    return response.data;
  },
};

export default AttachmentService;
