import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import axiosConfigCrm from "@/configs/axios.program";
import { CouponListType, CouponType, RequestBodyCouponsDto, RequestParamsGetCouponsDto } from "./type";

const CouponService = {
  getAll: async (params: RequestParamsGetCouponsDto) => {
    const response = await axiosConfigCrm.get<ResponseMockupPaginateDto<CouponType[]>>("/kupon", {
      params,
    });
    return response.data;
  },
  getAllList: async (params: RequestParamsGetCouponsDto) => {
    const response = await axiosConfigCrm.get<ResponseMockupPaginateDto<CouponListType[]>>("/list-kupon", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params?: any) => {
    const response = await axiosConfigCrm.get<ResponseMockupDto<CouponType>>(`/kupon/${id}`, {
      params,
    });
    return response.data;
  },
  update: async (id: number, payload: RequestBodyCouponsDto) => {
    const response = await axiosConfigCrm.put<ResponseMockupDto<CouponType>>(`/kupon/${id}`, payload);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigCrm.delete<ResponseMockupDto<CouponType>>(`/kupon/${id}`);
    return response.data;
  },
  deleteList: async (body: number[]) => {
    const response = await axiosConfigCrm.delete<ResponseMockupDto<CouponListType>>(`/list-kupon`, {
      data: {
        ids: body,
      },
    });
    return response.data;
  },
  add: async (payload: RequestBodyCouponsDto) => {
    const response = await axiosConfigCrm.post<ResponseMockupDto<CouponType>>("/kupon", payload);
    return response.data;
  },
  generate: async (couponId: number, payload: { quantity: number; expired_at: string }) => {
    const response = await axiosConfigCrm.post<ResponseMockupDto<CouponType>>(`/kupon/${couponId}/generate`, payload);
    return response.data;
  },
};

export default CouponService;
