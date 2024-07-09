import { StatusAttachment, TypeAttachment } from "@/configs/enums";
import { StudentType } from "../user/types";

export type AttachmentType = {
  id: number;
  module_id: number;
  status: StatusAttachment;
  for: TypeAttachment;
  title: string;
  link?: string;
  deskripsi: string;
  deadline: null | Date;
  lampiran?: {
    nama: string;
    url: string;
    ext: string;
  }[];
};

export type AssignmentType = {
  id: number;
  member_id: number;
  tugas_id: number;
  deskripsi: null | string;
  title: string;
  tanggal_dikumpulin: Date;
  created_at: Date;
  updated_at: Date;
  lampiran?: {
    nama: string;
    url: string;
    ext: string;
  }[];
  member: StudentType;
};

export type RequestBodyAttachmentDto = {
  module_id: number;
  title: string;
  deskripsi: string;
  status: StatusAttachment;
  for: TypeAttachment;
  link?: string;
  deadline: string;
  lampiran?: {
    nama: string;
    url: string;
    ext: string;
  }[];
};

export type RequestParamsGetAttachmentDto = {
  page: number;
  page_size: number;
  with?: string;
  program?: number;
  module?: number;
};

export type RequestParamsGetAttachmentDetailDto = {
  with?: string;
};
