import { Button } from "@/components/shared/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/shared/dropdown-menu";
import { StatusModule, SystemModule } from "@/configs/enums";
import { cn } from "@/lib/utils";
import { ModuleType } from "@/services/module/types";
import { Edit3Icon, EllipsisVerticalIcon, Loader2Icon, LockIcon, TrashIcon, UnlockIcon } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import EditModule from "./edit-module";
import errorResponse from "@/lib/error";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import ModuleService from "@/services/module/module.service";
import { toast } from "sonner";

type Props = {
  module: ModuleType;
};

function ModuleCard({ module }: Props) {
  const [isLoading, setLoading] = useState(false);
  const [isOpenDialog, setOpenDialog] = useState(false);
  const [typeAction, setTypeAction] = useState<"lock" | "unlock" | "edit" | "delete" | null>(null);
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = searchParams.get("page") ?? "1";
  const { programId } = useParams();

  const toggleDialog = () => {
    setOpenDialog(!isOpenDialog);
  };

  const openChangeWrapper = (value: boolean) => {
    if (typeAction !== "edit") {
      setOpenDialog(value);
    }
  };

  const renderContent = (val: typeof typeAction) => {
    switch (val) {
      case "edit":
        return <EditModule toggleDialog={toggleDialog} moduleId={module.id} />;
      case "delete":
        return (
          <>
            <DialogHeader>
              <DialogTitle>Hapus Modul</DialogTitle>
              <DialogDescription>Apakah yakin ingin menghapus modul ini?</DialogDescription>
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
                    const res = await ModuleService.delete(module.id);
                    if (res.success) {
                      toast.success("Modul berhasil dihapus!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["modules", +programId, page] });
                    queryClient.invalidateQueries({ queryKey: ["modules", +programId] });
                    queryClient.invalidateQueries({ queryKey: ["module", module.id] });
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
      case "lock":
        return (
          <>
            <DialogHeader>
              <DialogTitle>Kunci Modul</DialogTitle>
              <DialogDescription>Apakah yakin ingin kunci modul ini?</DialogDescription>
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
                    const res = await ModuleService.updateOne(module.id, {
                      status: StatusModule.LOCK,
                    });
                    if (res.success) {
                      toast.success("Modul berhasil di kunci!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["modules", +programId, page] });
                    queryClient.invalidateQueries({ queryKey: ["modules", +programId] });
                    queryClient.invalidateQueries({ queryKey: ["module", module.id] });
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
      case "unlock":
        return (
          <>
            <DialogHeader>
              <DialogTitle>Lepas Kunci Modul</DialogTitle>
              <DialogDescription>Apakah yakin ingin melepas kunci modul ini?</DialogDescription>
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
                    const res = await ModuleService.updateOne(module.id, {
                      status: StatusModule.UNLOCK,
                    });
                    if (res.success) {
                      toast.success("Modul berhasil di buka!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["modules", +programId, page] });
                    queryClient.invalidateQueries({ queryKey: ["modules", +programId] });
                    queryClient.invalidateQueries({ queryKey: ["module", module.id] });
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
      <div
        onClick={() => {
          router.push(`/program/list/${programId}/module/${module.id}`);
        }}
        className="border rounded-lg px-4 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition-colors"
      >
        <div>
          <div className="text-sm">
            <p className="font-bold">{module.nama}</p>
            <p className="text-gray-400">
              {moment(module.start_date).format("dddd")}, {moment(module.start_date).format("LL")} | {moment(module.start_date).format("LT")} -{" "}
              {moment(module.end_date).format("LT")}
            </p>
          </div>
        </div>
        <div className="flex gap-3 items-center pr-10">
          <div
            className={cn("rounded-full px-4 py-1 text-xs font-semibold", {
              "bg-orange-100 text-orange-500": module.sistem === SystemModule.OFFLINE,
              "bg-violet-100 text-violet-500": module.sistem === SystemModule.ONLINE,
            })}
          >
            {module.sistem}
          </div>
          {module.status === StatusModule.UNLOCK ? <UnlockIcon className="w-4 h-4 text-blue-500" /> : <LockIcon className="w-4 h-4 text-red-500" />}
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
            {module.status === StatusModule.LOCK ? (
              <DialogTrigger className="w-full">
                <DropdownMenuItem
                  onClick={() => {
                    setTypeAction("unlock");
                  }}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <UnlockIcon className="w-4 h-4 text-foreground" /> Lepas Kunci
                </DropdownMenuItem>
              </DialogTrigger>
            ) : null}
            {module.status === StatusModule.UNLOCK ? (
              <DialogTrigger className="w-full">
                <DropdownMenuItem
                  onClick={() => {
                    setTypeAction("lock");
                  }}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <LockIcon className="w-4 h-4 text-foreground" /> Kunci
                </DropdownMenuItem>
              </DialogTrigger>
            ) : null}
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
            "sm:max-w-[425px] md:max-w-[40rem] lg:max-w-[50rem] max-h-[80vh] overflow-auto": typeAction === "edit",
          })}
        >
          {renderContent(typeAction)}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ModuleCard;
