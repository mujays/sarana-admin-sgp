import { StatusModule, SystemModule } from "@/configs/enums";
import { ProgramType } from "../program/types";
import { AddOnsType } from "../addons/type.";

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
  materi?: MateriType[];
  addons?: AddOnsType;
};

export type MateriType = {
  nama: string;
  url: string;
  ext: string;
  id: number;
  module_id: number;
  tilte: string;
  isi: string;
  waktu: string;
};

export type RequestParamsGetModuleDto = {
  page: number;
  page_size: number;
  with?: string;
  program?: number;
  addons?: boolean;
};

export type RequestParamsGetModuleDetailDto = {
  with?: string;
};

export type RequestParamsGetMateriDto = {
  page: number;
  page_size: number;
  with?: string;
  module?: number;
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

export type RequestBodyMateriDto = {
  module_id: number;
  nama: string;
  isi: string;
  url?: string | null;
  ext?: string | null;
  waktu: string;
};
