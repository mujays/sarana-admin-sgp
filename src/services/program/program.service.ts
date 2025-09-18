import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
  TotalOnly,
} from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import {
  AbsenceType,
  FacilitiesType,
  ForumType,
  ProgramType,
  RequestBodyProgramDto,
  RequestParamsGetProgramDetailDto,
  RequestParamsGetProgramDto,
} from "./types";

const ProgramService = {
  getAll: async (params: RequestParamsGetProgramDto) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<ProgramType[]>
    >("/program", {
      params,
    });
    return response.data;
  },
  getTotal: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<TotalOnly>
    >("/program", {
      params: {
        total_only: true,
        ...params,
      },
    });
    return response.data;
  },
  getChart: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupDto<{ month: string[]; value: number[] }>
    >("/program", {
      params: {
        chart: true,
        year: new Date().getFullYear(),
        ...params,
      },
    });
    return response.data;
  },
  getAbsence: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<AbsenceType[]>
    >(`/absen`, {
      params,
    });
    return response.data;
  },
  getStatus: async () => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<string[]>>(
      "/enum/program/status"
    );
    return response.data;
  },
  add: async (payload: RequestBodyProgramDto) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<ProgramType>
    >("/program", payload);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyProgramDto) => {
    const response = await axiosConfigProgram.put<
      ResponseMockupDto<ProgramType>
    >(`/program/${id}`, payload);
    return response.data;
  },
  addSchedule: async (programId: number, payload: any) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<ProgramType>
    >(`/program/${programId}/schedules`, payload);
    return response.data;
  },
  updateAny: async (id: number, payload: any) => {
    const response = await axiosConfigProgram.patch<
      ResponseMockupDto<ProgramType>
    >(`/program/${id}`, payload);
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetProgramDetailDto) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupDto<ProgramType>
    >(`/program/${id}`, {
      params,
    });
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<ProgramType>
    >(`/program/${id}`);
    return response.data;
  },
  togglePublish: async (
    id: number,
    payload: {
      is_publish: boolean;
    }
  ) => {
    const response = await axiosConfigProgram.patch<
      ResponseMockupDto<ProgramType>
    >(`/program/${id}`, payload);
    return response.data;
  },
  addFacility: async (programId: number, payload: any) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<FacilitiesType>
    >(`/program/${programId}/facilities`, payload);
    return response.data;
  },
  getAllFacility: async (params: any, programId: number) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<FacilitiesType[]>
    >(`/program/${programId}/facilities`, {
      params,
    });
    return response.data;
  },
  updateFacilities: async (programId: number, facId: number, payload: any) => {
    const response = await axiosConfigProgram.put<
      ResponseMockupDto<FacilitiesType>
    >(`/program/${programId}/facilities/${facId}`, payload);
    return response.data;
  },
  getOneFacility: async (
    programId: number,
    facId: number,
    params?: RequestParamsGetProgramDetailDto
  ) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupDto<FacilitiesType>
    >(`/program/${programId}/facilities/${facId}`, {
      params,
    });
    return response.data;
  },
  deleteFacility: async (programId: number, facId: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<FacilitiesType>
    >(`/program/${programId}/facilities/${facId}`);
    return response.data;
  },
  addForum: async (programId: number, payload: any) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<ForumType>
    >(`/program/${programId}/forums`, payload);
    return response.data;
  },
  getAllForums: async (params: any, programId: number) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<ForumType[]>
    >(`/program/${programId}/forums`, {
      params,
    });
    return response.data;
  },
  updateForum: async (programId: number, facId: number, payload: any) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<ForumType>>(
      `/program/${programId}/forums/${facId}`,
      payload
    );
    return response.data;
  },
  getOneForum: async (
    programId: number,
    facId: number,
    params?: RequestParamsGetProgramDetailDto
  ) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<ForumType>>(
      `/program/${programId}/forums/${facId}`,
      {
        params,
      }
    );
    return response.data;
  },
  deleteForum: async (programId: number, facId: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<ForumType>
    >(`/program/${programId}/forums/${facId}`);
    return response.data;
  },
};

export default ProgramService;
