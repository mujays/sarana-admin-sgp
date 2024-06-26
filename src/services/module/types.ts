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
    name: string;
    url: string;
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
