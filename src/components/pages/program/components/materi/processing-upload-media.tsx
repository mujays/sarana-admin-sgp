/* eslint-disable react-hooks/exhaustive-deps */
import axiosConfigCore from "@/configs/axios";
import errorResponse from "@/lib/error";
import { ResponseMockupDto } from "@/types/mockup.type";
import axios, { CancelTokenSource } from "axios";
import { useEffect, useRef, useState } from "react";

type Props = {
  file: File;
  onSuccess: (val: { nama: string; ext: string; url: string }) => void;
};

function ProcessingUploadMedia({ file, onSuccess }: Props) {
  const [processUpload, setProcessUpload] = useState(0);
  const [cancelToken, setCancelToken] = useState<CancelTokenSource>();
  const initialized = useRef(false);
  const processingUpload = async () => {
    try {
      const source = axios.CancelToken.source();
      setCancelToken(source);
      const formData = new FormData();
      formData.append("upload", file);

      const response = await axiosConfigCore.post<ResponseMockupDto<{ url: string }>>("/upload", formData, {
        onUploadProgress: async (progressEvent) => {
          if (progressEvent && progressEvent.total) {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);

            if (percentCompleted > processUpload) {
              setProcessUpload(percentCompleted);
            }
          }
        },
        cancelToken: source.token,
      });
      onSuccess({
        ext: file.name.split(".").pop() as string,
        nama: file.name,
        url: response.data.data.url,
      });
    } catch (error: any) {
      setProcessUpload(100);
      if (axios.isCancel(error)) {
        return;
      }
      errorResponse(error);
    }
  };

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      processingUpload();
    }
  }, []);

  return (
    <div className="font-semibold">
      Uploading {file.name} ({processUpload.toFixed()})%
    </div>
  );
}

export default ProcessingUploadMedia;
