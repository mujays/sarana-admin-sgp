"use client";
import BodyContent from "@/components/shared/layout/body-content";
import RoleService from "@/services/role/role.service";
import UserService from "@/services/user/user.service";
import { useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { FaSpinner } from "react-icons/fa";
const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <div className="flex justify-center items-center h-40">
      <FaSpinner className="animate-spin h-10 w-10" />
    </div>
  ),
});

function Core() {
  const { data: roles, isLoading: rolesLoading } = useQuery({
    queryKey: ["rolesTotal"],
    queryFn: async () => {
      return await RoleService.getTotal();
    },
  });
  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ["usersTotal"],
    queryFn: async () => {
      return await UserService.getTotalUser({
        total_only: true,
      });
    },
  });

  return (
    <BodyContent title="Core Apps Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!usersLoading ? (
              users?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total User</p>
        </div>
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!rolesLoading ? (
              roles?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total Role</p>
        </div>
      </div>
    </BodyContent>
  );
}

export default Core;
