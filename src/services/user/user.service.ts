import axiosConfig from "@/configs/axios";
import { ResponseMockupDto, ResponseMockupPaginateDto, TotalOnly } from "@/types/mockup.type";
import { RequestBodyTeacherDto, RequestBodyUserDto, RequestParamsGetUserDetailDto, RequestParamsGetUserDto, StudentType, TeacherType, UserType } from "./types";

const UserService = {
  getAll: async (params: RequestParamsGetUserDto) => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<UserType[]>>("/user", {
      params,
    });
    return response.data;
  },
  getAllTeacher: async (params: RequestParamsGetUserDto) => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<TeacherType[]>>("/guru", {
      params,
    });
    return response.data;
  },
  getAllStudent: async (params: RequestParamsGetUserDto) => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<StudentType[]>>("/member", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetUserDetailDto) => {
    const response = await axiosConfig.get<ResponseMockupDto<UserType>>(`/user/${id}`, {
      params,
    });
    return response.data;
  },
  getOneTeacher: async (id: number, params?: RequestParamsGetUserDetailDto) => {
    const response = await axiosConfig.get<ResponseMockupDto<TeacherType>>(`/guru/${id}`, {
      params,
    });
    return response.data;
  },
  getTotal: async () => {
    const response = await axiosConfig.get<ResponseMockupPaginateDto<TotalOnly>>("/user", {
      params: {
        total_only: true,
      },
    });
    return response.data;
  },
  create: async (payload: RequestBodyUserDto) => {
    const response = await axiosConfig.post<ResponseMockupDto<UserType>>(`/user`, payload);
    return response.data;
  },
  createTeacher: async (payload: RequestBodyTeacherDto) => {
    const response = await axiosConfig.post<ResponseMockupDto<TeacherType>>(`/guru`, payload);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyUserDto) => {
    const response = await axiosConfig.put<ResponseMockupDto<UserType>>(`/user/${id}`, payload);
    return response.data;
  },
  updateTeacher: async (id: number, payload: RequestBodyTeacherDto) => {
    const response = await axiosConfig.put<ResponseMockupDto<TeacherType>>(`/guru/${id}`, payload);
    return response.data;
  },
  updateOne: async (payload: any) => {
    const response = await axiosConfig.patch<ResponseMockupDto<UserType>>(`/auth`, payload);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfig.delete<ResponseMockupDto<UserType>>(`/user/${id}`);
    return response.data;
  },
  deleteTeacher: async (id: number) => {
    const response = await axiosConfig.delete<ResponseMockupDto<TeacherType>>(`/guru/${id}`);
    return response.data;
  },
};

export default UserService;
