import { Avatar, AvatarImage } from "@/components/shared/avatar";
import axiosConfig from "@/configs/axios";
import axiosConfigProgram from "@/configs/axios.program";
import errorResponse from "@/lib/error";
import { cn } from "@/lib/utils";
import { ResponseMockupDto } from "@/types/mockup.type";
import axios, { CancelTokenSource } from "axios";
import Image from "next/image";
import { ChangeEvent, useEffect, useState } from "react";
import { FaCamera } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

type Props = {
  title: string;
  label: string;
  onChange: (val: string) => void;
  onDelete: () => void;
  value?: string;
  error?: string | null;
  description?: string | null;
};

export const validateImage = ({
  img,
  extPermissions,
  maxSize,
}: {
  img: File;
  extPermissions: string[];
  maxSize: number;
}) => {
  if (img) {
    if (!extPermissions.includes(img.type)) {
      throw new Error("Gambar tidak valid");
    }
    if (img.size >= maxSize) {
      throw new Error("Ukuran gambar minimal 5MB");
    }
    return img;
  }
};

function UploadPhoto({
  label,
  title,
  onChange,
  value,
  error,
  onDelete,
  description,
}: Props) {
  const [processUpload, setProcessUpload] = useState(value ? 100 : 0);
  const [cancelToken, setCancelToken] = useState<CancelTokenSource>();
  const [blobImage, setBlobImage] = useState(value);
  const [valueImage, setValueImage] = useState("");
  const [errorMsg, setErrorMsg] = useState(error);

  useEffect(() => {
    if (value) {
      setBlobImage(value);
      setValueImage(value);
    }
    // setProcessUpload(100);
  }, [value]);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      setErrorMsg("");
      if (e.target.files) {
        const fileImg = e.target.files[0];
        validateImage({
          img: fileImg,
          extPermissions: ["image/jpg", "image/jpeg", "image/png", "image/PNG"],
          maxSize: 5000000,
        });
        const blob = URL.createObjectURL(fileImg);
        setBlobImage(blob);
        setValueImage("");

        const source = axios.CancelToken.source();
        setCancelToken(source);
        const formData = new FormData();
        formData.append("upload", fileImg);
        const response = await axiosConfig.post<
          ResponseMockupDto<{ url: string }>
        >("/upload", formData, {
          onUploadProgress: (progressEvent) => {
            if (progressEvent) {
              const percentCompleted =
                (progressEvent.loaded / (progressEvent.total || 0)) * 100;

              if (percentCompleted <= 100) {
                setProcessUpload(percentCompleted);
              }
            }
          },
          cancelToken: source.token,
        });
        console.log({ response });
        onChange(response.data.data.url);
        setValueImage(response.data.data.url);
      }
    } catch (error: any) {
      setProcessUpload(100);
      if (axios.isCancel(error)) {
        // @ts-ignore
        setErrorMsg(error.message);
        return;
      }
      errorResponse(error);
    }
  };

  return (
    <div className="w-full">
      <label>{title}</label>
      {description && <p className="text-xs text-gray-400">{description}</p>}
      <p className="text-destructive text-sm py-1">{error || errorMsg}</p>
      <div
        className={cn(
          "relative flex rounded-lg bg-background flex-col items-center justify-center border border-dashed w-full lg:w-[20rem] aspect-video overflow-hidden",
          {
            "border-destructive": error || errorMsg,
          }
        )}
      >
        {blobImage && (
          <Image
            width={500}
            height={300}
            priority
            alt={"Thumbnail"}
            src={blobImage}
            sizes="100vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        )}
        {!blobImage && (
          <div className="z-[1] space-y-2">
            <Avatar className="w-20 h-20 relative">
              <AvatarImage alt="avatar" />
              <div className="absolute text-gray-600 inset-0 bg-secondary flex justify-center items-center">
                <FaCamera size={24} />
              </div>
              <label
                htmlFor="avatar"
                className="absolute z-10 inset-0 cursor-pointer"
              ></label>
              <input
                onChange={handleUpload}
                id="avatar"
                type="file"
                className="hidden"
                accept="image/*"
              />
            </Avatar>
            <label
              htmlFor="avatar"
              className="text-sm text-center block text-blue-500 font-medium cursor-pointer"
            >
              {label}
            </label>
          </div>
        )}
        {blobImage && (
          <div
            className={cn(
              "absolute inset-0 flex justify-center items-center bg-black/70 opacity-0",
              {
                "hover:opacity-100 transition-opacity opacity-0":
                  processUpload === 100 || valueImage,
                "opacity-100": processUpload < 100 && !valueImage,
              }
            )}
          >
            {processUpload === 100 || valueImage ? (
              <div
                onClick={() => {
                  setBlobImage("");
                  setValueImage("");
                  onDelete();
                }}
                className="text-white w-8 h-8 rounded-full border border-white flex justify-center items-center cursor-pointer"
              >
                <FaX />
              </div>
            ) : (
              <div className="text-white w-8 h-8 rounded-full flex justify-center items-center cursor-pointer">
                <span>{processUpload.toFixed()}%</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UploadPhoto;
