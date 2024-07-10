/* eslint-disable react-hooks/exhaustive-deps */
import axiosConfigProgram from "@/configs/axios.program";
import { cn, generateRandomAlphaNumeric } from "@/lib/utils";
import { ResponseMockupDto } from "@/types/mockup.type";
import axios from "axios";
import { EyeIcon, PlusIcon, TrashIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaFilePdf, FaRegFileExcel, FaRegFileImage, FaRegFileWord, FaSpinner } from "react-icons/fa";
import { FaNoteSticky, FaRegFileZipper } from "react-icons/fa6";

type Props = {
  defaultLength: number;
  placeholder: string;
  onChange: (value: { filename: string; ext: string; url: string; id: string }[]) => void;
  readonly?: boolean;
  value?: { filename: string; ext: string; url: string; id: string }[];
};

function UploadMultiple({ placeholder, onChange, value = [], defaultLength, readonly = false }: Props) {
  const [fileUploaded, setFileUploaded] = useState<{ id: string; file: File }[]>([]);

  const [successFiles, setSuccessFiles] = useState<{ filename: string; ext: string; url: string; id: string }[]>([]);
  const [values, setValues] = useState<{ filename: string; ext: string; url: string; id: string }[]>(value ? value : []);

  const deleteFile = (id: string) => {
    const hasDeleted = fileUploaded.filter((f) => f.id !== id);
    const hasDeletedSuccess = successFiles.filter((f) => f.id !== id);
    const hasDeletedValues = values.filter((f) => f.id !== id);

    setFileUploaded(hasDeleted);
    setValues(hasDeletedValues);
    setSuccessFiles(hasDeletedSuccess);
    onChange([...hasDeletedSuccess, ...hasDeletedValues]);
  };

  // useEffect(() => {
  //   if (successFiles.length) {
  //     console.log([...values, ...successFiles]);
  //     onChange([...values, ...successFiles]);
  //   }
  // }, [JSON.stringify(successFiles), JSON.stringify(values)]);

  useEffect(() => {
    if (value?.length) {
      setValues((prev) => {
        if (value.length) {
          if (prev.length && JSON.stringify(value) === JSON.stringify(prev)) {
            return value;
          }
          if (prev.length && JSON.stringify(value) !== JSON.stringify(prev)) {
            return prev;
          }
          if (!prev.length && value.length === defaultLength) {
            return value;
          } else {
            return prev;
          }
        }
        return [];
      });
    }
  }, [JSON.stringify(value)]);

  return (
    <div className="space-y-3">
      <label>{placeholder}</label>
      <div className="flex flex-wrap gap-3">
        {values.map((file) => (
          <ValueUploaded key={file.id} file={file} deleteFile={deleteFile} readonly={readonly} />
        ))}
        {fileUploaded.map((file) => (
          <ItemUploaded
            key={file.id}
            file={file}
            deleteFile={deleteFile}
            onChange={(val) => {
              onChange([...successFiles, ...values, val]);
              setSuccessFiles([...successFiles, val]);
            }}
          />
        ))}
        {!readonly && (
          <div className="border border-dashed hover:bg-gray-200 w-20 h-20 rounded-lg">
            <label htmlFor="file-upload" className="w-full h-full cursor-pointer flex justify-center items-center">
              <PlusIcon />
            </label>
            <input
              type="file"
              id="file-upload"
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  setFileUploaded([
                    ...fileUploaded,
                    {
                      id: generateRandomAlphaNumeric(6),
                      file: e.target.files[0],
                    },
                  ]);
                }
                e.target.value = "";
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

type ValueUploadedProps = {
  file: {
    filename: string;
    ext: string;
    url: string;
    id: string;
  };
  deleteFile: (id: string) => void;
  readonly?: boolean;
};
function ValueUploaded({ file, deleteFile, readonly = false }: ValueUploadedProps) {
  return (
    <div className={cn("relative w-20 h-20 rounded-lg overflow-hidden")}>
      {renderTypeFile(file.ext)}
      <div className={cn("absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex justify-center items-center gap-2")}>
        {!readonly && (
          <TrashIcon
            className="text-background cursor-pointer w-5 h-5"
            onClick={() => {
              deleteFile(file.id);
            }}
          />
        )}
        <EyeIcon onClick={() => window.open(file.url, "_blank")} className="text-background cursor-pointer w-5 h-5" />
      </div>
    </div>
  );
}

type ItemUploadedProps = {
  file: {
    id: string;
    file: File;
  };
  deleteFile: (id: string) => void;
  onChange: (value: { filename: string; ext: string; url: string; id: string }) => void;
};
function ItemUploaded({ file, deleteFile, onChange }: ItemUploadedProps) {
  const [blobFile, setBlobFile] = useState<null | { filename?: string; ext?: string; url?: string; status: "success" | "error" | "uploading" }>(null);

  const [processUpload, setProcessUpload] = useState(0);

  const initialized = useRef(false);

  const uploadProcess = async () => {
    try {
      setBlobFile({
        status: "uploading",
      });
      const formData = new FormData();
      const source = axios.CancelToken.source();
      formData.append("upload", file.file);
      const response = await axiosConfigProgram.post<ResponseMockupDto<string>>("/upload", formData, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent) {
            const percentCompleted = (progressEvent.loaded / (progressEvent.total || 0)) * 100;
            if (percentCompleted <= 100) {
              setProcessUpload(percentCompleted);
            }
          }
        },
        cancelToken: source.token,
      });
      setBlobFile({
        status: "success",
        ext: file.file.name.split(".").pop(),
        filename: file.file.name,
        url: response.data.data,
      });
      onChange({
        ext: file.file.name.split(".").pop() as string,
        filename: file.file.name,
        url: response.data.data,
        id: file.id,
      });
    } catch (error) {
      setBlobFile({
        status: "error",
      });
    }
  };

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      uploadProcess();
    }
  }, []);

  return (
    <>
      <div
        className={cn("relative w-20 h-20 rounded-lg border-destructive", {
          "border-destructive border-2": blobFile?.status === "error",
        })}
      >
        {blobFile?.status === "uploading" ? (
          <div className="w-full h-full rounded-lg flex flex-col items-center justify-center bg-gray-100">
            <p className="text-[10px]">Uploading</p>
            <FaSpinner className="animate-spin" />
          </div>
        ) : (
          <>
            {renderTypeFile(file.file.name.split(".").pop() as string)}
            <div className={cn("absolute rounded-lg inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex justify-center items-center gap-2")}>
              <TrashIcon
                className="text-background cursor-pointer w-5 h-5"
                onClick={() => {
                  deleteFile(file.id);
                }}
              />
              <EyeIcon onClick={() => window.open(URL.createObjectURL(file.file), "_blank")} className="text-background cursor-pointer w-5 h-5" />
            </div>
          </>
        )}
        {blobFile?.status === "error" && <p className="absolute -bottom-5 text-center w-full text-xs text-destructive">upload error</p>}
      </div>
    </>
  );
}

const renderTypeFile = (typeFile: string) => {
  if (["jpg", "jpeg", "png", "webp", "svg"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full rounded-lg h-full flex items-center justify-center bg-orange-100">
        <FaRegFileImage className="text-orange-500 w-6 h-6" />
      </div>
    );
  }
  if (["pdf"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full rounded-lg h-full flex items-center justify-center bg-red-100">
        <FaFilePdf className="text-red-500 w-6 h-6" />
      </div>
    );
  }
  if (["docx"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full rounded-lg h-full flex items-center justify-center bg-blue-100">
        <FaRegFileWord className="text-blue-500 w-6 h-6" />
      </div>
    );
  }
  if (["xlsx", "csv"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full rounded-lg h-full flex items-center justify-center bg-green-100">
        <FaRegFileExcel className="text-green-500 w-6 h-6" />
      </div>
    );
  }
  if (["zip", "rar"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full rounded-lg h-full flex items-center justify-center bg-violet-100">
        <FaRegFileZipper className="text-violet-500 w-6 h-6" />
      </div>
    );
  }
  return (
    <div className="w-full rounded-lg h-full flex items-center justify-center bg-orange-100">
      <FaNoteSticky className="text-orange-500 w-6 h-6" />
    </div>
  );
};

export default UploadMultiple;
