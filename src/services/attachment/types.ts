import { StatusAttachment, TypeAttachment } from "@/configs/enums";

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
