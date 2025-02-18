"use client";
import { ColumnDef } from "@tanstack/react-table";
import { TeacherType } from "@/services/user/types";
import ActionTeacher from "./action-teacher";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import UserService from "@/services/user/user.service";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import errorResponse from "@/lib/error";
import CheckComponents from "@/components/shared/check-component";

function useTeacher({ currentPage }: { currentPage: number }) {
  const queryClient = useQueryClient();
  const userHeader: ColumnDef<TeacherType>[] = [
    {
      accessorKey: "no",
      header: "No",
      cell: (props) => {
        const row = props.row.index + 1;
        return row + currentPage;
      },
    },
    {
      accessorKey: "name",
      header: "Nama",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.name}</span>;
      },
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.email}</span>;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        return (
          <ModalConfirmAsync
            title="Publish"
            description={`Fasilitator akan di ${
              row.original.status.toLowerCase() === "aktif"
                ? "nonaktifkan"
                : "aktifkan"
            }, apakah yakin?`}
            onConfirm={async () => {
              try {
                if (row.original.status.toLocaleLowerCase() === "nonaktif") {
                  const res = await UserService.updateStatusTeacher(
                    row.original.id,
                    "aktif"
                  );
                  if (res.success) {
                    toast.success(`Berhasil di aktifkan`);
                  }
                } else {
                  const res = await UserService.updateStatusTeacher(
                    row.original.id,
                    "nonaktif"
                  );
                  if (res.success) {
                    toast.success(`Berhasil di nonaktifkan`);
                  }
                }
                await queryClient.invalidateQueries({
                  queryKey: ["teacher", row.original.id],
                });
                await queryClient.invalidateQueries({ queryKey: ["teachers"] });
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          >
            <div className="cursor-pointer">
              <CheckComponents
                value={row.original.status.toLocaleLowerCase() === "aktif"}
              />
            </div>
          </ModalConfirmAsync>
        );
      },
    },
    {
      accessorKey: "phone",
      header: "Telepon",
      cell: ({ row }) => {
        return <span className="whitespace-nowrap">{row.original.phone}</span>;
      },
    },
    {
      header: "Action",
      enableHiding: false,
      cell: ({ row }) => {
        return <ActionTeacher data={row.original} />;
      },
    },
  ];

  return {
    userHeader,
  };
}

export default useTeacher;
