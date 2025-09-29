import { RoleType } from "../role/types";

export type UserType = {
  id: number;
  name: string;
  email: string;
  email_verified_at: null;
  avatar?: string;
  deleted_at: null | Date;
  created_at: null | Date;
  updated_at: null | Date;
  roles?: RoleType[] | number[];
};

export type TeacherType = {
  id: number;
  email: string;
  email_verified_at: Date | null;
  name: string;
  address: string;
  phone: string;
  avatar: string | null;
  status: string;
  deleted_at: Date | null;
  created_at: Date | null;
  updated_at: Date | null;
};

export type ReviewType = {
  id: number;
  title: string;
  content: string;
  deleted_at: Date | null;
  created_at: Date | null;
  updated_at: Date | null;
};

export type StudentType = {
  id: number;
  email: string;
  email_verified_at: Date | null;
  google_id: string | null;
  name: string;
  address: string;
  phone: string;
  avatar: string | null;
  status: string;
  deleted_at: Date | null;
  created_at: Date | null;
  updated_at: Date | null;
};

export type RequestParamsGetUserDto = {
  page?: number;
  page_size?: number;
  with?: string;
  select2?: boolean;
};

export type RequestParamsGetUserDetailDto = {
  with?: string;
  only?: string;
};

export type RequestBodyUserDto = {
  name: string;
  email: string;
  password?: string;
  roles?: number[];
  avatar?: string;
};

export type RequestBodyTeacherDto = {
  name: string;
  email: string;
  phone: string;
  address: string;
  password?: string;
  avatar?: string;
  status?: "aktif" | "nonaktif";
};
