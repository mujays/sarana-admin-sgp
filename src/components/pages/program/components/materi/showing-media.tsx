import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import PDFViewer from "@/components/shared/pdf-viewer";
import dynamic from "next/dynamic";
import Image from "next/image";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

type Props = {
  media: {
    url: string;
    ext: string;
  };
};

function ShowingMedia({ media }: Props) {
  if (["pdf"].includes(media.ext.toLowerCase())) {
    const baseUrl = "https://sekolahgurupemimpin.s3.ap-southeast-1.amazonaws.com";
    const urlFile = media.url.split(baseUrl);
    let host;
    if (window.location.hostname === "localhost") {
      host = window.location.origin + "/file";
    } else {
      host = baseUrl;
    }

    return <PDFViewer url={host + urlFile[1]} />;
  }
  if (["png", "jpg", "jpeg", "webp"].includes(media.ext.toLowerCase())) {
    return (
      <div className="relative flex-1 border rounded-lg overflow-hidden">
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
                src={media.url}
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
              src={media.url}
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
  if (media.ext && media.url && ["mov", "mp4", "3gp", "avi", "webm", "mkv"].includes(media.ext.toLowerCase())) {
    return (
      <div className="flex-1 border flex relative items-center bg-black rounded-lg">
        <ReactPlayer controls width="100%" height="100%" url={media.url} />
      </div>
    );
  }

  return <div>File Not Valid</div>;
}

export default ShowingMedia;
