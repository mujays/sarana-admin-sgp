import { StatusModule, SystemModule } from "@/configs/enums";
import { ProgramType } from "../program/types";

export type ModuleType = {
  id: number;
  program_id: number;
  nama: string;
  sistem: SystemModule;
  alamat?: null | string;
  link_zoom?: null | string;
  status: StatusModule;
  deskripsi: string;
  start_date: Date;
  end_date: Date;
  created_at: Date;
  updated_at: Date;
  program?: ProgramType;
  materi?: {
    nama: string;
    url: string;
    ext: string;
  }[];
};

export type RequestParamsGetModuleDto = {
  page: number;
  page_size: number;
  with?: string;
  program?: number;
};
export type RequestParamsGetModuleDetailDto = {
  with?: string;
};

export type RequestBodyModuleDto = {
  program_id: number;
  nama: string;
  deskripsi: string;
  sistem: SystemModule;
  start_date: string;
  end_date: string;
  link_zoom?: string | null;
  alamat?: string | null;
  materi?: {
    nama: string;
    url: string;
    ext: string;
  }[];
};
