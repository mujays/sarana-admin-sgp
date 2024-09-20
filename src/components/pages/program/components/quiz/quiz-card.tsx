import { useQueryClient } from "@tanstack/react-query";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/shared/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/shared/dropdown-menu";
import { useState } from "react";
import { Button } from "@/components/shared/button";
import errorResponse from "@/lib/error";
import { Edit3Icon, EllipsisVerticalIcon, Loader2Icon, TrashIcon, FileKey } from "lucide-react";
import { cn } from "@/lib/utils";
import { QuizType } from "@/services/quiz/types";
import QuizService from "@/services/quiz/quiz.service";
import { toast } from "sonner";
import Link from "next/link";

type Props = {
  quiz: QuizType;
};

function QuizCard({ quiz }: Props) {
  const [isLoading, setLoading] = useState(false);
  const [isOpenDialog, setOpenDialog] = useState(false);
  const [typeAction, setTypeAction] = useState<"edit" | "delete" | null>(null);
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const page = searchParams.get("page") ?? "1";
  const { moduleId } = useParams();

  const openChangeWrapper = (value: boolean) => {
    if (typeAction !== "edit") {
      setOpenDialog(value);
    }
  };

  const pathname = usePathname();

  const toggleDialog = () => {
    setOpenDialog(!isOpenDialog);
  };

  const renderContent = (val: typeof typeAction) => {
    switch (val) {
      case "delete":
        return (
          <>
            <DialogHeader>
              <DialogTitle>Hapus Kuis</DialogTitle>
              <DialogDescription>Apakah yakin ingin menghapus kuis ini?</DialogDescription>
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
                    const res = await QuizService.deleteQuiz(quiz.id);
                    if (res.success) {
                      toast.success("Kuis berhasil dihapus!");
                    }
                    queryClient.invalidateQueries({ queryKey: ["quizez", +moduleId, page] });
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
            <p className="font-bold">{quiz.name}</p>
            <p className="text-gray-400">{quiz.question_count ? `${quiz.question_count} Pertanyaan` : "-"}</p>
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
            <DropdownMenuItem asChild>
              <Link className="flex items-center gap-2 cursor-pointer" href={`${pathname}/${quiz.id}/edit-quiz`}>
                <Edit3Icon className="w-4 h-4 text-foreground" /> Edit
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link className="flex items-center gap-2 cursor-pointer" href={`${pathname}/${quiz.id}/jawaban-kuis`}>
                <FileKey className="w-4 h-4 text-foreground" /> Hasil Jawaban
              </Link>
            </DropdownMenuItem>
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

export default QuizCard;
