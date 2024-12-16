import { ProgramType } from "../program/types";
import { UserType } from "../user/types";

export type TemplateCertificateType = {
  id: number;
  program_id: number;
  cover: string;
  content: string;
  status: string;
  is_barcode: number;
  position_barcode: null | string;
  barcode_url: null | string;
  created_at: string;
  updated_at: string;
};

export type CertificateType = {
  id: number;
  program_id: number;
  member_id: number;
  nomor_sertifikat: string;
  is_can_download: boolean;
  created_at: string;
  updated_at: string;
  program: ProgramType;
  member: UserType;
};

export type RequestBodyTemplateDto = {
  program_id?: number;
  content?: string;
  cover?: string;
  position_barcode?: string | null;
  barcode_url?: string;
  status?: string;
  is_barcode?: boolean;
};
