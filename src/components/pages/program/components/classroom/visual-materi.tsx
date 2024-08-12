import { MateriType } from "@/services/module/types";
import RenderContent from "./render-content";
import { Button } from "@/components/shared/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  materi?: MateriType;
};

function VisualMateri({ materi }: Props) {
  return (
    <div className="w-full">
      <RenderContent materi={materi} />
      <div className="mt-5 pt-5 border-t-2">
        <div className="flex justify-between">
          <p className="font-bold text-3xl">{materi?.nama}</p>
          <div className="flex gap-3">
            <Button variant={"outline"} className="border-blue-500 text-blue-500 hover:bg-blue-500 w-32 flex justify-center">
              <ChevronLeft /> Previous
            </Button>
            <Button variant={"outline"} className="border-blue-500 text-blue-500 hover:bg-blue-500 w-32 flex justify-center">
              Next
              <ChevronRight />
            </Button>
          </div>
        </div>
        <p className="mt-3">{materi?.isi}</p>
      </div>
    </div>
  );
}

export default VisualMateri;
