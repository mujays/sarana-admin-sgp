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

export type RequestParamsGetUserDto = {
  page: number;
  page_size: number;
  with: string;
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
