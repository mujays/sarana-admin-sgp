import axiosConfig from "@/configs/axios";
import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
  TotalOnly,
} from "@/types/mockup.type";
import {
  RequestBodyTeacherDto,
  RequestBodyUserDto,
  RequestParamsGetUserDetailDto,
  RequestParamsGetUserDto,
  StudentType,
  TeacherType,
  UserType,
  ReviewType,
} from "./types";
import axiosConfigCrm from "@/configs/axios.crm";
import axiosConfigProgram from "@/configs/axios.program";

const UserService = {
  getAll: async (params: RequestParamsGetUserDto) => {
    const response = await axiosConfig.get<
      ResponseMockupPaginateDto<UserType[]>
    >("/user", {
      params,
    });
    return response.data;
  },
  getAllTeacher: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<TeacherType[]>
    >("/fasilitator", {
      params,
    });
    return response.data;
  },
  getChartTeacher: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupDto<{ month: string[]; value: number[] }>
    >("/fasilitator", {
      params,
    });
    return response.data;
  },
  getChartStudent: async (params: any) => {
    const response = await axiosConfigCrm.get<
      ResponseMockupDto<{ month: string[]; value: number[] }>
    >("/member", {
      params,
    });
    return response.data;
  },
  getAllStudent: async (params: any) => {
    const response = await axiosConfigCrm.get<
      ResponseMockupPaginateDto<StudentType[]>
    >("/member", {
      params,
    });
    return response.data;
  },
  getAllStudentProgram: async (programId: number, params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<StudentType[]>
    >(`/program/${programId}/members`, {
      params,
    });
    return response.data;
  },
  assignMember: async (programId: number, payload: any) => {
    const response = await axiosConfigCrm.post<ResponseMockupDto<StudentType>>(
      `/program/${programId}/members`,
      payload
    );
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetUserDetailDto) => {
    const response = await axiosConfig.get<ResponseMockupDto<UserType>>(
      `/user/${id}`,
      {
        params,
      }
    );
    return response.data;
  },
  getOneTeacher: async (id: number, params?: RequestParamsGetUserDetailDto) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupDto<TeacherType>
    >(`/fasilitator/${id}`, {
      params,
    });
    return response.data;
  },
  getTotalUser: async (params: any) => {
    const response = await axiosConfig.get<
      ResponseMockupPaginateDto<TotalOnly>
    >("/user", {
      params,
    });
    return response.data;
  },
  getTotalTeacher: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<TotalOnly>
    >("/fasilitator", {
      params,
    });
    return response.data;
  },
  getTotalStudent: async (params: any) => {
    const response = await axiosConfigCrm.get<
      ResponseMockupPaginateDto<TotalOnly>
    >("/member", {
      params,
    });
    return response.data;
  },
  create: async (payload: RequestBodyUserDto) => {
    const response = await axiosConfig.post<ResponseMockupDto<UserType>>(
      `/user`,
      payload
    );
    return response.data;
  },
  createTeacher: async (payload: RequestBodyTeacherDto) => {
    const response = await axiosConfigCrm.post<ResponseMockupDto<TeacherType>>(
      `/fasilitator`,
      payload
    );
    return response.data;
  },
  update: async (id: number, payload: RequestBodyUserDto) => {
    const response = await axiosConfig.put<ResponseMockupDto<UserType>>(
      `/user/${id}`,
      payload
    );
    return response.data;
  },
  updateTeacher: async (id: number, payload: RequestBodyTeacherDto) => {
    const response = await axiosConfigCrm.put<ResponseMockupDto<TeacherType>>(
      `/fasilitator/${id}`,
      payload
    );
    return response.data;
  },
  updateStatusTeacher: async (id: number, status: string) => {
    const response = await axiosConfigCrm.patch<ResponseMockupDto<TeacherType>>(
      `/fasilitator/${id}`,
      {
        status,
      }
    );
    return response.data;
  },
  updateStatusMember: async (id: number, status: string) => {
    const response = await axiosConfigCrm.patch<ResponseMockupDto<StudentType>>(
      `/member/${id}`,
      {
        status,
      }
    );
    return response.data;
  },
  resetPassword: async (id: number) => {
    const response = await axiosConfigCrm.get<ResponseMockupDto<StudentType>>(
      `/member/${id}/reset-password`
    );
    return response.data;
  },
  updateOne: async (payload: any) => {
    const response = await axiosConfig.patch<ResponseMockupDto<UserType>>(
      `/auth`,
      payload
    );
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfig.delete<ResponseMockupDto<UserType>>(
      `/user/${id}`
    );
    return response.data;
  },
  deleteTeacher: async (id: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<TeacherType>
    >(`/fasilitator/${id}`);
    return response.data;
  },
  deleteStudent: async (id: number) => {
    const response = await axiosConfigCrm.delete<
      ResponseMockupDto<TeacherType>
    >(`/member/${id}`);
    return response.data;
  },
  getReview: async () => {
    const response = await axiosConfigCrm.get<
      ResponseMockupPaginateDto<ReviewType[]>
    >(`/review`);
    return response.data;
  },
  deleteReview: async (id: number) => {
    const response = await axiosConfigCrm.delete<ResponseMockupDto<ReviewType>>(
      `/review/${id}`
    );
    return response.data;
  },
};

export default UserService;
