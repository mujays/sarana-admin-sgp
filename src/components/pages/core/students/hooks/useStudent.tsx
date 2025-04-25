import { ColumnDef } from "@tanstack/react-table";
import { StudentType } from "@/services/user/types";
import ModalConfirmAsync from "@/components/shared/modal-confirm-async";
import UserService from "@/services/user/user.service";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import errorResponse from "@/lib/error";
import CheckComponents from "@/components/shared/check-component";
import { Button } from "antd";

function useStudent({ currentPage }: { currentPage: number }) {
  const queryClient = useQueryClient();
  const userHeader: ColumnDef<StudentType>[] = [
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
                  const res = await UserService.updateStatusMember(
                    row.original.id,
                    "aktif"
                  );
                  if (res.success) {
                    toast.success(`Berhasil di aktifkan`);
                  }
                } else {
                  const res = await UserService.updateStatusMember(
                    row.original.id,
                    "nonaktif"
                  );
                  if (res.success) {
                    toast.success(`Berhasil di nonaktifkan`);
                  }
                }
                await queryClient.invalidateQueries({
                  queryKey: ["member", row.original.id],
                });
                await queryClient.invalidateQueries({ queryKey: ["members"] });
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
      accessorKey: "reset",
      header: "Reset Password",
      cell: ({ row }) => {
        return (
          <ModalConfirmAsync
            title="Reset Password"
            description={`Password akan direset, apakah yakin?`}
            onConfirm={async () => {
              try {
                const res = await UserService.resetPassword(row.original.id);
                if (res.success) {
                  toast.success(`Password berhasil di reset`);
                }
                await queryClient.invalidateQueries({
                  queryKey: ["member", row.original.id],
                });
                await queryClient.invalidateQueries({ queryKey: ["members"] });
              } catch (error: any) {
                errorResponse(error);
              }
            }}
          >
            <Button type="primary">Reset</Button>
          </ModalConfirmAsync>
        );
      },
    },
  ];

  return {
    userHeader,
  };
}

export default useStudent;
