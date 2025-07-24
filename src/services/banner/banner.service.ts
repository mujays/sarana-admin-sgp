import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
  TotalOnly,
} from "@/types/mockup.type";
import {
  BannerType,
  RequestBodyBannerDto,
  RequestParamsBannerDto,
} from "./types";
import axiosConfigCms from "@/configs/axios.cms";

const BannerService = {
  getAll: async (params: RequestParamsBannerDto) => {
    const response = await axiosConfigCms.get<
      ResponseMockupPaginateDto<BannerType[]>
    >("/user/banner", {
      params,
    });
    return response.data;
  },
  getTotal: async () => {
    const response = await axiosConfigCms.get<
      ResponseMockupPaginateDto<TotalOnly>
    >("/user/banner", {
      params: {
        total_only: true,
      },
    });
    return response.data;
  },
  getOne: async (id: number) => {
    const response = await axiosConfigCms.get<ResponseMockupDto<BannerType>>(
      `/user/banner/${id}`
    );
    return response.data;
  },
  create: async (payload: RequestBodyBannerDto) => {
    const response = await axiosConfigCms.post<ResponseMockupDto<BannerType>>(
      `/user/banner`,
      payload
    );
    return response.data;
  },
  update: async (id: number, payload: RequestBodyBannerDto) => {
    const response = await axiosConfigCms.put<ResponseMockupDto<BannerType>>(
      `/user/banner/${id}`,
      payload
    );
    return response.data;
  },
  togglePublish: async (
    id: number,
    payload: {
      is_publish: boolean;
    }
  ) => {
    const response = await axiosConfigCms.patch<ResponseMockupDto<BannerType>>(
      `/user/banner/${id}`,
      payload
    );
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigCms.delete<ResponseMockupDto<BannerType>>(
      `/user/banner/${id}`
    );
    return response.data;
  },
};

export default BannerService;
