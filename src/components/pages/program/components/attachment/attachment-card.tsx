import { AttachmentType } from "@/services/attachment/types";
import { useQueryClient } from "@tanstack/react-query";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/shared/dropdown-menu";
import { useState } from "react";
import { Button } from "@/components/shared/button";
import AttachmentService from "@/services/attachment/attachment.service";
import { toast } from "sonner";
import errorResponse from "@/lib/error";
import { Edit3Icon, EllipsisVerticalIcon, Loader2Icon, TrashIcon } from "lucide-react";
import moment from "moment";
import { cn } from "@/lib/utils";
import { TypeAttachment } from "@/configs/enums";
import EditAttachment from "./edit-attachment";
import Link from "next/link";

type Props = {
  attachment: AttachmentType;
};

function AttachmentCard({ attachment }: Props) {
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
        return <EditAttachment toggleDialog={toggleDialog} attachmentId={attachment.id} />;
      case "delete":
        return (
          <>
            <DialogHeader>
              <DialogTitle>Hapus Tugas</DialogTitle>
              <DialogDescription>Apakah yakin ingin menghapus tugas ini?</DialogDescription>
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
                    const res = await AttachmentService.delete(attachment.id);
                    if (res.success) {
                      toast.success("Tugas berhasil dihapus!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["attachments", +moduleId, page] });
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
      <Link
        href={`/program/list/${programId}/assignment/${attachment.id}`}
        className="border rounded-lg px-4 py-2 flex justify-between items-center hover:bg-gray-100 cursor-pointer transition-colors"
      >
        <div>
          <div className="text-sm">
            <p className="font-bold">{attachment.title}</p>
            <p className="text-gray-400">Deadline : {attachment.deadline ? `${moment(attachment.deadline).format("dddd")}, ${moment(attachment.deadline).format("LL")}` : "-"}</p>
          </div>
        </div>
        <div className="flex gap-3 items-center pr-10">
          <div className={cn("rounded-full bg-green-100 text-green-500 px-4 py-1 text-xs capitalize font-semibold")}>{attachment.status.toUpperCase()}</div>
          <div
            className={cn("rounded-full px-4 py-1 text-xs capitalize font-semibold", {
              "bg-orange-100 text-orange-500": attachment.for.toUpperCase() === TypeAttachment.GROUP.toUpperCase(),
              "bg-violet-100 text-violet-500": attachment.for.toUpperCase() === TypeAttachment.INDIVIDU.toUpperCase(),
            })}
          >
            {attachment.for}
          </div>
        </div>
      </Link>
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
            "sm:max-w-[425px] md:max-w-[40rem] lg:max-w-[50rem] max-h-[80vh] overflow-auto": typeAction === "edit",
          })}
        >
          {renderContent(typeAction)}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AttachmentCard;
