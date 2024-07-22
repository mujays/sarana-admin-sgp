import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import { X } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

type Props = {
  media: {
    nama: string;
    url: string;
    ext: string;
  }[];
  handleDelete?: (url: string) => void;
  readonly: boolean;
};

function ShowingMedia({ media, handleDelete, readonly }: Props) {
  return (
    <div className="flex flex-wrap flex-col md:flex-row gap-3 my-5">
      {media.map((med, i) => {
        if (["png", "jpg", "jpeg", "webp"].includes(med.ext.toLowerCase())) {
          return (
            <div key={i} className="relative flex-1 border rounded-lg overflow-hidden">
              {!readonly ? <X onClick={() => handleDelete!(med.url)} className="text-gray-50 bg-black/30 rounded-full absolute top-1 right-1 w-4 h-4" /> : null}
              <Dialog>
                <DialogTrigger asChild>
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="aspect-video overflow-hidden"
                  >
                    <Image
                      width={500}
                      height={300}
                      priority
                      sizes="100vw"
                      alt="Media Gambar"
                      src={med.url}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        cursor: "pointer",
                      }}
                    />
                  </div>
                </DialogTrigger>
                <DialogContent
                  className="sm:max-w-[425px] md:max-w-[35rem] lg:max-w-[40rem] max-h-[90vh] bg-transparent  ring-0 ring-transparent !border-transparent overflow-hidden focus:border-none focus:ring-transparent"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <DialogTitle>{""}</DialogTitle>
                  <Image
                    width={500}
                    height={300}
                    priority
                    sizes="600px"
                    alt="Media Gambar"
                    src={med.url}
                    style={{
                      width: "100%",
                      height: "auto",
                      cursor: "pointer",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>
          );
        }
        if (["mov", "mp4", "3gp", "avi", "webm", "mkv"].includes(med.ext.toLowerCase())) {
          return (
            <div className="flex-1 border flex relative items-center bg-black rounded-lg overflow-hidden" key={med.url}>
              {!readonly ? <X className="text-gray-50 bg-black/30 rounded-full absolute top-1 right-1 w-4 h-4 z-50" onClick={() => handleDelete!(med.url)} /> : null}
              <ReactPlayer controls width="100%" height="100%" url={med.url} />
            </div>
          );
        }
      })}
    </div>
  );
}

export default ShowingMedia;
