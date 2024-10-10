import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { AddOnsType, RequestBodyAddOnsDto, RequestParamsGetAddOnsDto } from "./type.";

const AddOnsService = {
  getAll: async (params: RequestParamsGetAddOnsDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<AddOnsType[]>>("/add-ons", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params?: any) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<AddOnsType>>(`/add-ons/${id}`, {
      params,
    });
    return response.data;
  },
  update: async (id: number, payload: RequestBodyAddOnsDto) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<AddOnsType>>(`/add-ons/${id}`, payload);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<AddOnsType>>(`/add-ons/${id}`);
    return response.data;
  },

  add: async (payload: RequestBodyAddOnsDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<AddOnsType>>("/add-ons", payload);
    return response.data;
  },
  togglePublish: async (
    id: number,
    payload: {
      is_publish: boolean;
    }
  ) => {
    const response = await axiosConfigProgram.patch<ResponseMockupDto<AddOnsType>>(`/add-ons/${id}`, payload);
    return response.data;
  },
};

export default AddOnsService;
