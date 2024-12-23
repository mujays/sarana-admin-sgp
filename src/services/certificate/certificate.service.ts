import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
} from "@/types/mockup.type";

import axiosConfigProgram from "@/configs/axios.program";
import {
  CertificateType,
  RequestBodyTemplateDto,
  TemplateCertificateType,
} from "./type";

const CertificateService = {
  getAllTemplate: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<TemplateCertificateType[]>
    >("/template-sertifikat", { params });
    return response.data;
  },
  getCertificate: async (params: any) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<CertificateType[]>
    >("/sertifikat", { params });
    return response.data;
  },
  updateCertificate: async (id: number, payload: any) => {
    const response = await axiosConfigProgram.put<
      ResponseMockupPaginateDto<CertificateType>
    >(`/sertifikat/${id}`, payload);
    return response.data;
  },
  addTemplate: async (payload: RequestBodyTemplateDto) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<TemplateCertificateType>
    >("/template-sertifikat", payload);
    return response.data;
  },
  updateTemplate: async (id: number, payload: RequestBodyTemplateDto) => {
    const response = await axiosConfigProgram.put<
      ResponseMockupDto<TemplateCertificateType>
    >(`/template-sertifikat/${id}`, payload);
    return response.data;
  },
  getOneTemplate: async (id: number) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupDto<TemplateCertificateType>
    >(`/template-sertifikat/${id}`);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<TemplateCertificateType>
    >(`/template-sertifikat/${id}`);
    return response.data;
  },
};

export default CertificateService;
