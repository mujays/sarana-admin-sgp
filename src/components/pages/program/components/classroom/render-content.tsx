"use client";

import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

import { Image } from "antd";

import { MateriType } from "@/services/module/types";
import PDFViewer from "@/components/shared/pdf-viewer";

type Props = {
  materi?: MateriType;
};

function RenderContent({ materi }: Props) {
  if (materi) {
    if (["pdf"].includes(materi?.ext?.toLowerCase())) {
      const baseUrl = "https://sekolahgurupemimpin.s3.ap-southeast-1.amazonaws.com";
      const urlFile = materi?.url.split(baseUrl);
      let host;
      if (window.location.hostname === "localhost") {
        host = window.location.origin + "/file";
      } else {
        host = baseUrl;
      }

      return (
        <div
          onContextMenu={(e) => {
            e.preventDefault();
          }}
        >
          <PDFViewer url={host + urlFile[1]} />
        </div>
      );
    }

    if (["mov", "mp4", "3gp", "avi", "webm", "mkv"].includes(materi?.ext?.toLowerCase())) {
      return (
        <div
          onContextMenu={(e) => {
            e.preventDefault();
          }}
        >
          <ReactPlayer
            config={{
              file: {
                attributes: {
                  controlsList: "nodownload",
                },
              },
            }}
            controls
            playing={false}
            width="100%"
            height="100%"
            url={materi?.url}
          />
        </div>
      );
    }
    if (["png", "jpg", "jpeg", "webp"].includes(materi?.ext?.toLowerCase())) {
      return (
        <div className="flex justify-center">
          <Image height={300} alt="materi" src={materi?.url} />
        </div>
      );
    }
  }

  return null;
}

export default RenderContent;
