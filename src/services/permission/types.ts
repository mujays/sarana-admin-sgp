export type PermissionType = {
  id: number;
  function: string;
  apps: string;
  pivot: {
    user_id: number;
    roles_id: number;
  };
};

export type RequestParamsGetPermissionsDto = {
  page: number;
  page_size: number;
  apps?: string;
};
