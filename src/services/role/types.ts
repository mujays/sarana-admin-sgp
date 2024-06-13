import { PermissionType } from "../permission/types";

export type RoleType = {
  id: number;
  nama: string;
  pivot: {
    user_id: number;
    roles_id: number;
  };
  permission?: PermissionType[] | number[];
};

export type RequestParamsGetRolesDto = {
  page: number;
  page_size: number;
  with?: string;
};

export type RequestParamsGetRoleDetailDto = {
  with?: string;
  only?: string;
};

export type RequestBodyRoleDto = {
  nama: string;
  permissions: number[];
};
