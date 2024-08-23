import { Button } from "@/components/shared/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shared/dialog";
import { Input } from "@/components/shared/input";
import { Label } from "@/components/shared/label";
import errorResponse from "@/lib/error";
import { Editor } from "@tiptap/react";
import * as React from "react";
import { FaUpload } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { FaX } from "react-icons/fa6";
import Image from "next/image";
import { ResponseMockupDto } from "@/types/mockup.type";
import axiosConfigProgram from "@/configs/axios.program";
import { validateImage } from "./upload-photo";

type ModalImageProps = {
  children: React.ReactNode;
  editor: Editor;
};

function ModalImage({ children, editor }: ModalImageProps) {
  const [isOpenDialog, setOpenDialog] = React.useState(false);
  const [blobImage, setBlobImage] = React.useState("");
  const [imageState, setImage] = React.useState<File | null>(null);
  const [errorMsg, setErrorMsg] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const openChangeWrapper = (value: boolean) => {
    setOpenDialog(value);
    setErrorMsg("");
    setBlobImage("");
    setImage(null);
  };

  const handleSubmit = async () => {
    try {
      if (imageState) {
        setIsLoading(true);
        const formData = new FormData();
        formData.append("upload", imageState);
        const response = await axiosConfigProgram.post<ResponseMockupDto<string>>("/upload", formData);
        const url = response.data.data;
        console.log(response.data.data);
        editor.chain().focus().setImage({ src: url }).run();
        setOpenDialog(false);
      }
    } catch (error: any) {
      errorResponse(error);
    } finally {
      setIsLoading(false);
      setBlobImage("");
      setImage(null);
    }
  };

  return (
    <Dialog open={isOpenDialog} onOpenChange={openChangeWrapper}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Gambar</DialogTitle>
        </DialogHeader>
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 gap-2 h-64">
            <span className="text-xs">Ukuran gambar minimal 5 MB</span>
            <div className="relative h-full rounded-lg overflow-hidden">
              {blobImage && (
                <div className={cn("absolute transition-opacity inset-0 flex justify-center items-center bg-black/70 opacity-0 hover:opacity-100")}>
                  <div
                    onClick={() => {
                      setBlobImage("");
                      setImage(null);
                    }}
                    className="text-white w-8 h-8 rounded-full border border-white flex justify-center items-center cursor-pointer"
                  >
                    <FaX />
                  </div>
                </div>
              )}
              {blobImage ? (
                <Image
                  width={500}
                  height={300}
                  priority
                  alt={"Image"}
                  src={blobImage}
                  sizes="100vw"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Label htmlFor="image" className="flex justify-center items-center bg-slate-50 border-slate-400 border border-dashed w-full h-full cursor-pointer">
                  <FaUpload className="w-10 h-10" />
                </Label>
              )}
            </div>
            <Input
              id="image"
              className="hidden"
              onChange={(e) => {
                try {
                  setErrorMsg("");
                  if (e.target.files) {
                    const fileImg = e.target.files[0];
                    validateImage({ img: fileImg, extPermissions: ["image/jpg", "image/jpeg", "image/png", "image/PNG"], maxSize: 5000000 });
                    const blob = URL.createObjectURL(fileImg);
                    setBlobImage(blob);
                    setImage(fileImg);
                    e.target.value = "";
                  }
                } catch (error: any) {
                  errorResponse(error);
                }
              }}
              accept="image/*"
              type="file"
            />
          </div>
        </div>

        {errorMsg && <span className="text-destructive">{errorMsg}</span>}
        <DialogFooter className="sm:justify-start mt-5">
          <Button onClick={handleSubmit} disabled={!blobImage || isLoading}>
            {isLoading ? "Loading..." : "Sisipkan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ModalImage;
