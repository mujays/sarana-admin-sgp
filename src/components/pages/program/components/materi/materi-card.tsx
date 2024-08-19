import { useQueryClient } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/shared/dropdown-menu";
import { useState } from "react";
import { Button } from "@/components/shared/button";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import { Edit3Icon, EllipsisVerticalIcon, Loader2Icon, TrashIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { MateriType } from "@/services/module/types";
import EditMateri from "./edit-materi";
import ModuleService from "@/services/module/module.service";

type Props = {
  materi: MateriType;
};

function MateriCard({ materi }: Props) {
  const [isLoading, setLoading] = useState(false);
  const [isOpenDialog, setOpenDialog] = useState(false);
  const [typeAction, setTypeAction] = useState<"edit" | "delete" | null>(null);
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = searchParams.get("page") ?? "1";
  const { moduleId, programId } = useParams();
  const pathname = usePathname();

  const openChangeWrapper = (value: boolean) => {
    if (typeAction !== "edit") {
      setOpenDialog(value);
    }
  };

  const toggleDialog = () => {
    setOpenDialog(!isOpenDialog);
  };

  const renderContent = (val: typeof typeAction) => {
    switch (val) {
      case "edit":
        return <EditMateri materiId={materi.id} toggleDialog={toggleDialog} />;
      case "delete":
        return (
          <>
            <DialogHeader>
              <DialogTitle>Hapus Materi</DialogTitle>
              <DialogDescription>Apakah yakin ingin menghapus materi ini?</DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex flex-col md:flex-row gap-3 md:gap-0">
              <DialogClose asChild>
                <Button variant="secondary" className="w-20 text-foreground" size="sm">
                  Batal
                </Button>
              </DialogClose>
              <Button
                className="w-20"
                disabled={isLoading}
                onClick={async () => {
                  try {
                    setLoading(true);
                    const res = await ModuleService.deleteMateri(materi.id);
                    if (res.success) {
                      toast.success("Materi berhasil dihapus!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["materies", +moduleId, page] });
                    setOpenDialog(false);
                  } catch (error: any) {
                    errorResponse(error);
                  } finally {
                    setLoading(false);
                  }
                }}
                size="sm"
              >
                {isLoading ? <Loader2Icon className="animate-spin" /> : "Ya"}
              </Button>
            </DialogFooter>
          </>
        );
      default:
        return <div>-</div>;
    }
  };

  return (
    <div className="relative">
      <div className="border rounded-lg px-4 py-2 flex justify-between items-center  transition-colors">
        <div>
          <div className="text-sm">
            <p className="font-bold">{materi.nama}</p>
            <p className="text-gray-400">{materi.waktu || "-"}</p>
          </div>
        </div>
      </div>
      <Dialog open={isOpenDialog} onOpenChange={openChangeWrapper}>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <EllipsisVerticalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DialogTrigger className="w-full">
              <DropdownMenuItem
                onClick={() => {
                  setTypeAction("edit");
                  setOpenDialog(true);
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Edit3Icon className="w-4 h-4 text-foreground" /> Edit
              </DropdownMenuItem>
            </DialogTrigger>
            <DropdownMenuItem
              onClick={() => {
                setOpenDialog(true);
                setTypeAction("delete");
              }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <TrashIcon className="w-4 h-4 text-foreground" /> Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DialogContent
          className={cn("sm:max-w-[425px]", {
            "sm:max-w-[425px] md:max-w-[44rem] lg:max-w-[50rem] max-h-[80vh] overflow-auto": typeAction === "edit",
          })}
        >
          {renderContent(typeAction)}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default MateriCard;
