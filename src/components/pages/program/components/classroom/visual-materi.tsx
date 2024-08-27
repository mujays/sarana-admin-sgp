import { MateriType } from "@/services/module/types";
import RenderContent from "./render-content";
import { Button } from "@/components/shared/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  materi?: MateriType;
  activeMateri: (number | null)[];
};

function VisualMateri({ materi, activeMateri }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { push } = useRouter();
  return (
    <div className="w-full">
      {materi ? <RenderContent materi={materi} /> : null}
      <div className="mt-5 pt-5 border-t-2">
        <div className="flex justify-between">
          <p className="font-bold text-3xl">{materi?.nama}</p>
          <div className="flex gap-3">
            <Button
              variant={"outline"}
              disabled={activeMateri[0] === null || !materi}
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.set("materi", activeMateri[0]!.toString());
                push(`${pathname}?${params.toString()}`);
              }}
              className="border-blue-500 text-blue-500 hover:bg-blue-500 w-32 flex justify-center"
            >
              <ChevronLeft /> Sebelumnya
            </Button>
            <Button
              variant={"outline"}
              disabled={activeMateri[2] === null || !materi}
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                params.set("materi", activeMateri[2]!.toString());
                push(`${pathname}?${params.toString()}`);
              }}
              className="border-blue-500 text-blue-500 hover:bg-blue-500 w-32 flex justify-center"
            >
              Selanjutnya
              <ChevronRight />
            </Button>
          </div>
        </div>
        <div className="mt-3" dangerouslySetInnerHTML={{ __html: materi?.isi as string }} />
      </div>
    </div>
  );
}

export default VisualMateri;
