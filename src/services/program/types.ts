export type ProgramType = {
  id: number;
  title: string;
  slug: string;
  tipe: string;
  status: string;
  harga: number;
  url: null | string;
  deskripsi: null | string;
  start_pendaftaran: null | Date;
  end_pendaftaran: null | Date;
  start_program: null | Date;
  end_program: null | Date;
  is_publish: boolean;
  published_at: null | Date;
  created_at: null | Date;
  updated_at: null | Date;
  meta: {
    id: number;
    name: string;
    value: string;
  }[];
  goal: {
    id: number;
    program_id: number;
    name: string;
  }[];
};

export type RequestParamsGetProgramDto = {
  page: number;
  page_size: number;
  with?: string;
};

export type RequestBodyProgramDto = {
  title: string;
  harga: number;
  tipe: string;
  url: string;
  deskripsi: string;
  meta: {
    id: number;
    name: string;
    value: string;
  }[];
  goal: {
    id: number;
    program_id: number;
    name: string;
  }[];
};
