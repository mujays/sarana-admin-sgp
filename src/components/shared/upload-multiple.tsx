/* eslint-disable react-hooks/exhaustive-deps */
import { generateRandomAlphaNumeric } from "@/lib/utils";
import { EyeIcon, PlusIcon, TrashIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { FaFilePdf, FaRegFileExcel, FaRegFileImage, FaRegFileWord } from "react-icons/fa";
import { FaNoteSticky, FaRegFileZipper } from "react-icons/fa6";

type Props = {};

function UploadMultiple({}: Props) {
  const [fileUploaded, setFileUploaded] = useState<{ id: string; file: File }[]>([]);

  const deleteFile = (id: string) => {
    const hasDeleted = fileUploaded.filter((f) => f.id !== id);
    setFileUploaded(hasDeleted);
  };

  return (
    <div className="space-y-3">
      <label>Upload</label>
      <div className="flex flex-wrap gap-3">
        {fileUploaded.map((file) => (
          <ItemUploaded key={file.id} file={file} deleteFile={deleteFile} />
        ))}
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
                console.log(e.target.files[0].name.split(".").pop());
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
};
function ItemUploaded({ file }: ItemUploadedProps) {
  const [blobFile, setBlobFile] = useState("");

  useEffect(() => {
    const blob = URL.createObjectURL(file.file);
    setBlobFile(blob);
  }, []);

  return (
    <div className="relative w-20 h-20 rounded-lg overflow-hidden">
      {renderTypeFile(file.file.name.split(".").pop() as string)}
      <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex justify-center items-center gap-2">
        <TrashIcon className="text-background cursor-pointer w-5 h-5" />
        <EyeIcon className="text-background cursor-pointer w-5 h-5" />
      </div>
    </div>
  );
}

const renderTypeFile = (typeFile: string) => {
  if (["jpg", "jpeg", "png", "webp", "svg"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-orange-100">
        <FaRegFileImage className="text-orange-500 w-6 h-6" />
      </div>
    );
  }
  if (["pdf"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-red-100">
        <FaFilePdf className="text-red-500 w-6 h-6" />
      </div>
    );
  }
  if (["docx"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-blue-100">
        <FaRegFileWord className="text-blue-500 w-6 h-6" />
      </div>
    );
  }
  if (["xlsx", "csv"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-green-100">
        <FaRegFileExcel className="text-green-500 w-6 h-6" />
      </div>
    );
  }
  if (["zip", "rar"].includes(typeFile.toLowerCase())) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-violet-100">
        <FaRegFileZipper className="text-violet-500 w-6 h-6" />
      </div>
    );
  }
  return (
    <div className="w-full h-full flex items-center justify-center bg-orange-100">
      <FaNoteSticky className="text-orange-500 w-6 h-6" />
    </div>
  );
};

export default UploadMultiple;
