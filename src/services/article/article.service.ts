import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
  TotalOnly,
} from "@/types/mockup.type";
import {
  ArticleType,
  RequestBodyArticleDto,
  RequestParamsArticleDetailDto,
  RequestParamsArticleDto,
} from "./type";
import axiosConfigCms from "@/configs/axios.cms";

const ArticleService = {
  getAll: async (params: RequestParamsArticleDto) => {
    const response = await axiosConfigCms.get<
      ResponseMockupPaginateDto<ArticleType[]>
    >("/user/article", {
      params,
    });
    return response.data;
  },
  getTotal: async () => {
    const response = await axiosConfigCms.get<
      ResponseMockupPaginateDto<TotalOnly>
    >("/user/article", {
      params: {
        total_only: true,
      },
    });
    return response.data;
  },
  getChart: async () => {
    const response = await axiosConfigCms.get<
      ResponseMockupPaginateDto<{ month: string[]; value: number[] }>
    >("/user/article", {
      params: {
        chart: true,
        year: new Date().getFullYear(),
      },
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsArticleDetailDto) => {
    const response = await axiosConfigCms.get<ResponseMockupDto<ArticleType>>(
      `/user/article/${id}`,
      {
        params,
      }
    );
    return response.data;
  },
  create: async (payload: RequestBodyArticleDto) => {
    const response = await axiosConfigCms.post<ResponseMockupDto<ArticleType>>(
      `/user/article`,
      payload
    );
    return response.data;
  },
  update: async (id: number, payload: RequestBodyArticleDto) => {
    const response = await axiosConfigCms.put<ResponseMockupDto<ArticleType>>(
      `/user/article/${id}`,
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
    const response = await axiosConfigCms.patch<ResponseMockupDto<ArticleType>>(
      `/user/article/${id}`,
      payload
    );
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigCms.delete<
      ResponseMockupDto<ArticleType>
    >(`/user/article/${id}`);
    return response.data;
  },
};

export default ArticleService;
