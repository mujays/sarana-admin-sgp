import { TemplateCertificateType } from "../certificate/type";
import { ModuleType } from "../module/types";
import { TeacherType, UserType } from "../user/types";

export type ProgramType = {
  id: number;
  title: string;
  slug: string;
  tipe: string;
  status: string;
  harga: number;
  harga_po: number;
  url: string;
  capacity: null | number;
  deskripsi: string;
  start_pendaftaran: Date;
  end_pendaftaran: Date;
  start_program: Date;
  end_program: Date;
  is_publish: boolean;
  published_at: null | Date;
  created_at: null | Date;
  updated_at: null | Date;
  guru_count?: number;
  member_count?: number;
  module_count?: number;
  guru?: TeacherType[];
  template_active?: TemplateCertificateType;
  schedules: ScheduleType[];
  facilities: FacilitiesType[];
  forum: ForumType | null;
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

export type FacilitiesType = {
  id: number;
  program_id: number;
  name: string;
  icon: string;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export type ForumType = {
  id: number;
  program_id: number;
  title: string;
  is_active: boolean;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export type ScheduleType = {
  id: number;
  program_id: number;
  type: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  timezone: string;
  fasilitator_id: number;
  is_active: boolean;
  zoom_meeting_id: string;
  zoom_join_url: string;
  zoom_passcode: string;
  location_name: string | null;
  location_address: string | null;
  location_lat: string | null;
  location_lng: string | null;
  fasilitator: TeacherType;
  created_at: string;
  updated_at: string;
};

export type AbsenceType = {
  id: number;
  module_id: number;
  member_id: number;
  waktu_hadir: Date;
  created_at: Date | null;
  updated_at: Date | null;
  module?: ModuleType;
  member?: UserType;
};

export type RequestParamsGetProgramDto = {
  page: number;
  page_size: number;
  with?: string;
};
export type RequestParamsGetProgramDetailDto = {
  with?: string;
  count?: string;
};

export type RequestBodyProgramDto = {
  title: string;
  harga: number;
  harga_po: number;
  capacity?: number | null;
  tipe: string;
  url: string;
  deskripsi: string;
  start_pendaftaran: string | null;
  status?: string;
  end_pendaftaran: string | null;
  start_program: string | null;
  end_program: string | null;
  meta: {
    name: string;
    value: string;
  }[];
  goal: {
    name: string;
  }[];
};
